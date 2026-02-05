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
        className="flex items-center gap-2 rounded-lg bg-white/10 p-2 text-gray-300 transition-colors hover:bg-white/20 hover:text-white"
        title="Sign out"
      >
        <LogOut className="h-5 w-5" />
      </button>
    </form>
  );
}
