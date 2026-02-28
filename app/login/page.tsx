import { signIn } from "@/auth";

const authAction = async () => {
  "use server";
  await signIn("google", { redirectTo: "/courses" });
};

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#070707] px-4 py-10 sm:px-6 sm:py-14">
      <section className="relative w-full max-w-xl overflow-hidden rounded-[2rem] border border-white/12 bg-[#101010] p-8 text-center sm:p-12">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-[-120px] top-[-140px] h-[280px] w-[280px] rounded-full bg-[radial-gradient(circle,_rgba(71,143,235,0.28),_transparent_70%)]" />
          <div className="absolute bottom-[-180px] right-[-120px] h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,_rgba(196,255,69,0.22),_transparent_70%)]" />
        </div>

        <div className="relative z-10 flex flex-col items-center">
          <p className="text-xs font-semibold tracking-[0.12em] text-white/52 uppercase">
            Proximity AI
          </p>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[#f4f4f2] sm:text-4xl">
            Continue with Google
          </h1>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-white/64 sm:text-base">
            Access your course dashboard to generate new microcourses and manage
            chapter content.
          </p>

          <form action={authAction} className="mt-8 w-full max-w-sm">
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#c4ff45] px-5 py-3.5 text-sm font-semibold text-black transition hover:bg-[#d4ff72]"
            >
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white text-xs font-bold">
                G
              </span>
              Continue with Google
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
