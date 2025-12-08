"use client";

import { Button } from "@/components/ui/button";
import { useSession } from "@/lib/auth-actions";
import { signOutFn } from "@/lib/utils";
import Link from "next/link";

export default function Home() {
  const { data: session } = useSession();
  return (
    <h1 className="text-2xl py-1 text-rose-50 bg-rose-500 flex items-center justify-between w-full">
      Flowin{" "}
      <Link href={!session ? "/auth/sign-in" : ""}>
        <Button onClick={() => (session ? signOutFn() : "")}>Welcome!</Button>
      </Link>
      {/* {sign} */}
      {(session?.user.name) || "Lol"}
      {}
    </h1>
  );
}
