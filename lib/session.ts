import { NextResponse } from "next/server";

import { auth } from "@/auth";

export async function requireSession() {
  const session = await auth();

  if (!session?.user) {
    throw NextResponse.json(
      { error: "Unauthorized - Please login" },
      { status: 401 }
    );
  }

  return session as typeof session & { user: NonNullable<typeof session.user> };
}
