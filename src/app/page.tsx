import { Button } from "@heroui/button";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Button className="m-4" size="sm">
        <Link href="/signin">Sign In</Link>
      </Button>
      <Button className="m-4" size="sm">
        <Link href="/signup">Sign Up</Link>
      </Button>
      <Link href="/dashboard">
        <Button className="m-4" size="sm">
          Dashboard
        </Button>
      </Link>
    </>
  );
}
