import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-surface/98 backdrop-blur-md border-b-2 border-primary/30 shadow-sm">
      <nav className="container mx-auto px-4 py-5">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="text-3xl font-bold gradient-text hover:opacity-80 transition-opacity">
            FixMyTVNow
          </Link>
          <div className="flex gap-8">
            <Link
              href="/"
              className="text-text font-medium hover:text-accent transition-colors text-lg">
              الرئيسية
            </Link>
            <Link
              href="/services/receivers"
              className="text-text font-medium hover:text-accent transition-colors text-lg">
              الخدمات
            </Link>
            <Link
              href="/contact"
              className="text-text font-medium hover:text-accent transition-colors text-lg">
              اتصل بنا
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
