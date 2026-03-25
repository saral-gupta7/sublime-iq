// components/sign-out-button.tsx
import { LogOut } from "lucide-react";

import { signOut } from "@/auth";

export function SignOutButton() {
  return (
    <form
      action={async () => {
        "use server";
        await signOut({ redirectTo: "/" });
      }}
    >
      <button
        type="submit"
        className="app-button-ghost w-full justify-center px-4 py-2.5"
        title="Sign out"
      >
        <LogOut className="h-5 w-5" />
        Log out
      </button>
    </form>
  );
}
