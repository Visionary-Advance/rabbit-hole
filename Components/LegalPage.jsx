import Link from "next/link";

// Shared layout for the Privacy Policy, Terms and Refund Policy pages.
export default function LegalPage({ title, updated, children }) {
  return (
    <div className="min-h-screen bg-black text-black-300">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:bg-primary-green focus:text-black-900 focus:px-4 focus:py-2 focus:rounded-full"
      >
        Skip to main content
      </a>
      <header className="px-6 md:px-16 py-6 border-b border-black-700">
        <Link href="/" className="text-primary-green font-medium hover:underline">
          &larr; Back to The Rabbit Hole Tea Bar
        </Link>
      </header>
      <main id="main" className="max-w-3xl mx-auto px-6 py-12 md:py-16">
        <h1 className="font-quicksand text-4xl md:text-5xl font-bold text-white mb-3">{title}</h1>
        <p className="text-black-300 mb-10">Last updated: {updated}</p>
        <div className="space-y-8 leading-relaxed [&_h2]:font-quicksand [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-white [&_h2]:mb-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_p]:mb-3 [&_a]:text-primary-green [&_a]:underline">
          {children}
        </div>
        <nav aria-label="Policies" className="mt-12 pt-6 border-t border-black-700 flex flex-wrap gap-6">
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms of Service</Link>
          <Link href="/refund-policy">Refund Policy</Link>
        </nav>
      </main>
    </div>
  );
}
