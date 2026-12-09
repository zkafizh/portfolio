import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-[1320px] flex-col justify-center px-5 py-20 md:px-8">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
        404 / Not found
      </p>
      <h1 className="mt-5 max-w-[12ch] font-serif text-[clamp(3rem,8vw,6rem)] leading-[0.95] tracking-[-0.03em]">
        This page is not part of the build.
      </h1>
      <p className="mt-6 max-w-[52ch] text-muted">
        The portfolio is being rebuilt. The work and contact sections are on
        the home page.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex w-fit items-center gap-2 border border-line px-4 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-paper transition-colors duration-200 hover:border-accent hover:text-accent"
      >
        Back to the home page
      </Link>
    </main>
  );
}
