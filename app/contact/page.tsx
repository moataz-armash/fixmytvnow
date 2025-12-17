import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <>
      <Header />
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-5xl font-bold mb-4 leading-tight gradient-text">
                اتصل بنا
              </h1>
              <div className="w-32 h-1.5 bg-gradient-to-r from-primary via-accent to-primary mx-auto mb-6 rounded-full"></div>
              <p className="text-xl text-text-muted">
                نحن هنا لمساعدتك في جميع احتياجاتك
              </p>
            </div>

            <div className="bg-surface border-2 border-primary/30 rounded-xl p-10 shadow-lg">
              <form className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-text mb-2 font-semibold">
                    الاسم
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="w-full px-4 py-3 bg-background border-2 border-primary/30 rounded-lg text-text focus:outline-none focus:border-primary transition-colors"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-text mb-2 font-semibold">
                    رقم الهاتف
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full px-4 py-3 bg-background border-2 border-primary/30 rounded-lg text-text focus:outline-none focus:border-primary transition-colors"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="service"
                    className="block text-text mb-2 font-semibold">
                    نوع الخدمة
                  </label>
                  <select
                    id="service"
                    name="service"
                    className="w-full px-4 py-3 bg-background border-2 border-primary/30 rounded-lg text-text focus:outline-none focus:border-primary transition-colors"
                    required>
                    <option value="">اختر الخدمة</option>
                    <option value="receivers">تركيب ريسيفيرات ودشوش</option>
                    <option value="repair">تصليح شاشات</option>
                    <option value="subscription">اشتراكات bein SPORTS</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-text mb-2 font-semibold">
                    الرسالة
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    className="w-full px-4 py-3 bg-background border-2 border-primary/30 rounded-lg text-text focus:outline-none focus:border-primary transition-colors resize-none"
                    required></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full px-8 py-4 gradient-primary hover:opacity-90 text-white rounded-lg font-semibold text-lg transition-all shadow-lg shadow-accent/30 hover:shadow-xl transform hover:scale-[1.02]">
                  إرسال الرسالة
                </button>
              </form>
            </div>

            <div className="mt-12">
              <h2 className="text-3xl font-bold mb-8 text-center gradient-text">
                معلومات الاتصال
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                <div className="bg-surface border-2 border-accent/30 rounded-xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow hover:border-accent">
                  <div className="text-4xl mb-4">📞</div>
                  <h3 className="text-2xl font-bold mb-3 gradient-text">
                    الهاتف
                  </h3>
                  <a
                    href="tel:0506898004"
                    className="text-xl font-semibold text-secondary hover:text-accent transition-colors block">
                    0506898004
                  </a>
                  <p className="text-text-muted mt-2">اتصل بنا مباشرة</p>
                </div>
                <div className="bg-surface border-2 border-accent/30 rounded-xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow hover:border-accent">
                  <div className="text-4xl mb-4">📧</div>
                  <h3 className="text-2xl font-bold mb-3 gradient-text">
                    البريد الإلكتروني
                  </h3>
                  <a
                    href="mailto:ebrahim@fixmytvnow.com"
                    className="text-lg font-semibold text-secondary hover:text-accent transition-colors break-all">
                    ebrahim@fixmytvnow.com
                  </a>
                  <p className="text-text-muted mt-2">راسلنا على البريد</p>
                </div>
              </div>

              {/* Google Maps Embed */}
              <div className="mt-8">
                <h2 className="text-3xl font-bold mb-6 text-center gradient-text">
                  موقعنا
                </h2>
                <div className="bg-surface border-2 border-accent/30 rounded-xl overflow-hidden shadow-lg">
                  <div className="relative w-full h-96">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3622.5!2d46.642201!3d24.802253!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDQ4JzA4LjEiTiA0NsKwMzgnMzIuMCJF!5e0!3m2!1sen!2sus!4v1704892800000!5m2!1sen!2sus"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="absolute inset-0"></iframe>
                  </div>
                  <div className="p-4 bg-gradient-to-r from-accent/10 to-primary/5">
                    <a
                      href="https://www.google.com/maps/place/24%C2%B048'08.1%22N+46%C2%B038'31.9%22E/@24.8022542,46.6415573,19z/data=!3m1!4b1!4m10!1m5!3m4!2zMjTCsDQ4JzA4LjEiTiA0NsKwMzgnMzIuMCJF!8m2!3d24.80225!4d46.6422222!3m3!8m2!3d24.802253!4d46.642201?hl=en&entry=ttu&g_ep=EgoyMDI1MTIwOS4wIKXMDSoASAFQAw%3D%3D"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent hover:text-primary font-semibold transition-colors flex items-center justify-center gap-2">
                      <span>فتح في خرائط Google</span>
                      <span>↗</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
