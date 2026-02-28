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
        className="flex items-center gap-2 rounded-full border border-white/20 bg-white/5 p-2 text-white/75 transition hover:border-white/35 hover:text-white"
        title="Sign out"
      >
        <LogOut className="h-5 w-5" />
      </button>
    </form>
  );
}
