"use server"

import { signIn, signOut } from "@/auth/next-auth"
import { db } from "@/db/drizzle"
import { users } from "@/db/schema"
import bcryptjs from "bcryptjs"
import { eq } from "drizzle-orm"

export async function getCredentialUserFromDb(email: string, password: string) {
  try {
    const existedUser = await db.query.users.findFirst({
      where: eq(users.email, email)
    })

    if (!existedUser) {
      return {
        success: false,
        message: "User not found."
      }
    }

    if (!existedUser.password) {
      return {
        success: false,
        message: "Password is required."
      }
    }

    const isPasswordMatches = await bcryptjs.compare(
      password, existedUser.password
    )

    if (!isPasswordMatches) {
      return {
        success: false,
        message: "Password is incorrect."
      }
    }

    return {
      success: true,
      data: existedUser
    }
  } catch (error: any) {
    return {
      success: false,
      message: error.message
    }
  }
}

export async function register(
  name: string, email: string, password: string
) {
  try {
    const existedUser = await getCredentialUserFromDb(email, password);
    if (!existedUser.success && existedUser.message == "User not found.") {

      const hash = await bcryptjs.hash(password, 10);

      const [insertedUser] = await db.insert(users).values({
        name: name,
        email: email, password: hash
      }).returning({ id: users.id, email: users.email });

      return {
        success: true,
        data: insertedUser
      }

    }

    if (!existedUser.success && existedUser.message == "Password is required.") {
      const hash = await bcryptjs.hash(password, 10);

      const [insertedUser] = await db.update(users).set({
        password: hash
      }).where(eq(users.email, email)).returning({ id: users.id, email: users.email });

      return {
        success: true,
        data: insertedUser
      }
    }

    if (existedUser.success) {
      return {
        success: false,
        message: "User already exists."
      }
    }

  } catch (error: any) {
    return {
      success: false,
      message: error.message
    }
  }
}

export async function login(email: string, password: string) {
  try {
    console.log(email, password)
    const res = await signIn("credentials", {
      redirect: false,
      email,
      password
    });

    console.log(res)

    return {
      success: true,
      data: res
    }
  } catch (error) {
    return {
      success: false,
      message: "Email or password is incorrect."
    }
  }
}

export async function logout() {
  try {
    await signOut({
      redirect: false,
    })
    return {
      success: true
    };
  } catch (error: any) {
    return {
      success: false,
      message: error.message
    }
  }
}