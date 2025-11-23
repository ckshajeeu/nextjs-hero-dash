import { db } from "@/db/drizzle";
import { DrizzleAdapter } from "@auth/drizzle-adapter";
import NextAuth, { User } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { encode as defaultEncode } from "next-auth/jwt";
import { v4 as uuid } from "uuid";
import { getCredentialUserFromDb } from "@/actions/user.actions";
import Google from "next-auth/providers/google";
import type { NextAuthConfig } from "next-auth"

const adapter = DrizzleAdapter(db);

const authConfig: NextAuthConfig = {
  adapter: adapter,
  providers: [
    Google,

    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: {},
        password: {}
      },
      async authorize(credentials, request) {

        const resp = await getCredentialUserFromDb(credentials?.email as string, credentials?.password as string)
        if (resp.success) return resp.data as User

        return null
      }
    }),
  ],
  callbacks: {
    async jwt({ token, user, account }) {
      if (account?.provider === "credentials") {
        token.credentials = true;
      }
      return token
    }
  },
  jwt: {
    encode: async function (params) {
      if (params.token?.credentials) {
        const sessionToken = uuid()

        if (!params.token.sub) {
          throw new Error("No user Id found in token");
        }

        const createdSession = await adapter?.createSession?.({
          sessionToken: sessionToken,
          userId: params.token.sub,
          expires: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
        });

        if (!createdSession) {
          throw new Error("Failed to create session");
        }

        return sessionToken;
      }
      return defaultEncode(params)
    }
  },
  pages: {
    signIn: "/signin",
    signOut: "/signout",
  }
}

export const { handlers, signIn, signOut, auth } = NextAuth(authConfig)