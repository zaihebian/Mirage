import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-6 px-4 py-12 md:flex-row md:items-end md:justify-between md:px-8">
        <div>
          <p className="font-serif text-xl tracking-[0.28em] text-bone">MIRAGE</p>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-mist">
            Every price is real. Every purchase is imaginary. No money changes
            hands, nothing ships, and nothing is ever owed.
          </p>
        </div>
        <nav className="flex gap-6 text-sm text-mist" aria-label="Footer">
          <Link href="/products" className="hover:text-bone">Collection</Link>
          <Link href="/orders" className="hover:text-bone">Orders</Link>
          <Link href="/report" className="hover:text-bone">Report</Link>
        </nav>
      </div>
    </footer>
  );
}
