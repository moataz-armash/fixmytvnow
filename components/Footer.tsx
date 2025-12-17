import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-secondary via-primary to-secondary text-white border-t-2 border-accent/30 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">FixMyTVNow</h3>
            <p className="text-gray-300 leading-relaxed">
              حلول متكاملة لجميع احتياجاتك في عالم التلفزيون والأقمار الصناعية
            </p>
          </div>
          <div>
            <h4 className="text-xl font-semibold mb-4 text-white">
              روابط سريعة
            </h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/"
                  className="text-gray-300 hover:text-accent transition-colors">
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link
                  href="/services/receivers"
                  className="text-gray-300 hover:text-accent transition-colors">
                  الخدمات
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-gray-300 hover:text-accent transition-colors">
                  اتصل بنا
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-xl font-semibold mb-4 text-white">
              معلومات الاتصال
            </h4>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-center gap-3">
                <span className="text-2xl">📞</span>
                <a
                  href="tel:0506898004"
                  className="hover:text-accent transition-colors font-medium">
                  0506898004
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-2xl">📧</span>
                <a
                  href="mailto:ebrahim@fixmytvnow.com"
                  className="hover:text-accent transition-colors break-all font-medium">
                  ebrahim@fixmytvnow.com
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-accent/30 text-center text-gray-400">
          <p>
            &copy; {new Date().getFullYear()} FixMyTVNow. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
}
