import { signIn } from "@/auth";

const authAction = async () => {
  "use server";
  await signIn("google", { redirectTo: "/courses" });
};

export default function LoginPage() {
  return (
    <main className="page-shell-compact flex items-center justify-center">
      <section className="app-panel relative w-full max-w-xl overflow-hidden rounded-[2rem] p-8 text-center sm:p-12">
        <div className="pointer-events-none absolute inset-0">
          <div className="app-orb-indigo absolute left-[-120px] top-[-140px] h-[280px] w-[280px] rounded-full" />
          <div className="app-orb-cyan absolute bottom-[-180px] right-[-120px] h-[320px] w-[320px] rounded-full" />
        </div>

        <div className="relative z-10 flex flex-col items-center">
          <p className="app-eyebrow tracking-[0.12em]">
            Proximity AI
          </p>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Continue with Google
          </h1>
          <p className="app-copy mt-3 max-w-md text-sm leading-relaxed sm:text-base">
            Access your course dashboard to generate new microcourses and manage
            chapter content.
          </p>

          <form action={authAction} className="mt-8 w-full max-w-sm">
            <button
              type="submit"
              className="app-button-primary inline-flex w-full rounded-xl px-5 py-3.5"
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
