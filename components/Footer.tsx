import Link from "next/link";

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-[#060606]">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-4 px-4 py-7 text-center sm:flex-row sm:px-6 lg:px-8 sm:text-left">
        <p className="text-xs text-white/50">
          © {new Date().getFullYear()} Proximity AI. Build better microcourses.
        </p>
        <div className="flex items-center gap-5 text-xs text-white/55">
          <Link href="/about" className="transition hover:text-white">
            About
          </Link>
          <Link href="/features" className="transition hover:text-white">
            Features
          </Link>
          <Link href="/pricing" className="transition hover:text-white">
            Pricing
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
