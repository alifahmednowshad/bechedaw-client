"use client";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";

export default function TestAuth() {
  const register = async () => {
    const res = await authClient.signUp.email({
      name: "Test Seller",
      email: `test${Date.now()}@mail.com`,
      password: "Test1234",
      wantsToSell: true,
    });
    console.log(res);
  };
  return (
    <main className="p-10">
      <Button onClick={register}>Register test seller</Button>
    </main>
  );
}
