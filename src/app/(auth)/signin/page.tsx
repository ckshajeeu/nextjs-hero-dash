import { Divider } from "@heroui/divider";
import { Button } from "@heroui/button";
import { Link } from "@heroui/link";
import { Form } from "@heroui/form";
import { Input } from "@heroui/input";
import { Checkbox } from "@heroui/checkbox";
import PasswordInput from "@/components/password-input";
import { login } from "@/actions/user.actions";
import { redirect } from "next/navigation";
import { auth, signIn } from "@/auth/next-auth";

export default async function SingInPage() {
  const session = await auth();
  if (session && session.user) redirect("/dashboard");

  async function handleSignIn(formData: FormData) {
    "use server"

    const email = formData.get("email")?.toString();
    const password = formData.get("password")?.toString();

    if (email && password) {
      const res = await login(email, password);
      console.log(res);

      if (res.success) {
        redirect("/dashboard");
      }
    }
  }

  async function handleGoogleSignIn(formData: FormData) {
    "use server"
    await signIn("google")
  }

  return (
    <div className="flex h-screen w-screen items-center justify-center">
      <div className="m-2 rounded-large bg-content1 shadow-small px-8 pt-6 pb-10
        flex w-full max-w-sm flex-col gap-4">
        <div>
          <h1 className="text-large font-medium">Sign in to your account</h1>
          <p className="text-small text-default-500">to continue to dashboard</p>
        </div>

        <Form action={handleSignIn}>
          <Input
            isRequired
            label="Email Address"
            labelPlacement="inside"
            placeholder="Enter your email"
            name="email"
            type="email"
            variant="bordered"
          />

          <PasswordInput label="Password" name="password" placeholder="Enter your password" />

          <div className="flex w-full items-center justify-between px-1 py-2">
            <Checkbox name="remember" size="sm">Remember me</Checkbox>
            <Link className="text-default-500" href="#" size="sm">Forgot password?</Link>
          </div>

          <Button className="w-full" color="primary" type="submit">Sign In</Button>
        </Form>

        <div className="flex items-center gap-4 py-2">
          <Divider className="flex-1" />
          <p className="text-tiny text-default-500">OR</p>
          <Divider className="flex-1" />
        </div>

        <div className="flex flex-col gap-2">
          <form action={handleGoogleSignIn}>
            <Button
              className="w-full"
              startContent={<span className="flat-color-icons--google w-6 h-6" />}
              variant="bordered"
              type="submit">
              Sign in with Google
            </Button>
          </form>
          <Button
            isDisabled
            startContent={<span className="skill-icons--github-dark w-6 h-6" />} variant="bordered">
            Sign in with Github
          </Button>
          <span className="icon-[skill-icons:github-dark]" />
        </div>


        <div>
          <p className="text-small">Need to create an account? &nbsp;
            <Link href="/signup" size="sm">Sign up</Link>
          </p>
        </div>

      </div>
    </div >
  )
}