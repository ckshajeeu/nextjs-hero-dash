import { Divider } from "@heroui/divider";
import { Button } from "@heroui/button";
import { Link } from "@heroui/link";
import { Form } from "@heroui/form";
import { Input } from "@heroui/input";
import PasswordInput from "@/app/components/PasswordInput";

export default function SingInPage() {
  async function handleSignUp(formData: FormData) {
      "use server"
  
      const email = formData.get("email")?.toString()
      const password = formData.get("password")?.toString()
  
      // if (email && password) {
      //   const res = await login(email, password)
      //   console.log(res);
        
      //   if (res.success) {
      //     redirect("/")
      //   }
      // }
    }

  return (
    <div className="flex h-screen w-screen items-center justify-center">
      <div className="m-2 rounded-large bg-content1 shadow-small px-8 pt-6 pb-10
        flex w-full max-w-sm flex-col gap-4">
        <div>
          <h1 className="text-large font-medium">Sign Up</h1>
          <p className="text-small text-default-500">to create a new account</p>
        </div>

        <Form action={handleSignUp}>
          <Input
            isRequired
            label="Name"
            labelPlacement="inside"
            placeholder="Enter your name"
            name="name"
            type="text"
            variant="bordered"
          />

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

          <PasswordInput label="Confirm Password" name="confirmPassword" placeholder="Confirm your password" />

          <Button className="w-full mt-2" color="primary" type="submit">Sign Up</Button>
        </Form>

        <div className="flex items-center gap-4 py-2">
          <Divider className="flex-1" />
          <p className="text-tiny text-default-500">OR</p>
          <Divider className="flex-1" />
        </div>

        <div className="flex flex-col gap-2">
          <Button
            startContent={<span className="flat-color-icons--google w-6 h-6" />}
            variant="bordered">
            Sign up with Google
          </Button>
          <Button
            startContent={<span className="skill-icons--github-dark w-6 h-6" />} variant="bordered">
            Sign up with Github
          </Button>
          <span className="icon-[skill-icons:github-dark]" />
        </div>


        <div>
          <p className="text-small">Already have an account? &nbsp;
            <Link href="/signin" size="sm">Sign In</Link>
          </p>
        </div>

      </div>
    </div>
  )
}