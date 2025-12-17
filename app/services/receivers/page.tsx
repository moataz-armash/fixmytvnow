import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";
import Image from "next/image";

// Server Component - SSR by default
async function getServiceData() {
  return {
    title: "تركيب ريسيفيرات ودشوش",
    description:
      "نقدم خدمة احترافية لتركيب وتجهيز أجهزة الاستقبال والأطباق الفضائية بأحدث التقنيات وأفضل الأسعار",
    icon: "📡",
    imageUrl: "/satellite_receiver_dish_installation.png",
    features: [
      "تركيب أطباق فضائية بجميع الأحجام",
      "تجهيز أجهزة الاستقبال الحديثة",
      "ضبط الإشارة وتحسين جودة الصورة",
      "صيانة دورية وضمان على الخدمة",
      "استشارة مجانية قبل التركيب",
      "خدمة سريعة في نفس اليوم",
    ],
  };
}

export default async function ReceiversService() {
  const service = await getServiceData();

  return (
    <>
      <Header />
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto">
            <AnimatedSection>
              <div className="text-center mb-12">
                <div className="text-7xl mb-6">{service.icon}</div>
                <h1 className="text-5xl leading-tight font-bold mb-4 gradient-text">
                  {service.title}
                </h1>
                <div className="w-32 h-1.5 bg-gradient-to-r from-primary via-accent to-primary mx-auto mb-6 rounded-full"></div>
                <p className="text-xl text-text-muted max-w-2xl mx-auto">
                  {service.description}
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="mb-8 rounded-xl overflow-hidden shadow-lg">
                <div className="relative w-full">
                  <Image
                    src={service.imageUrl}
                    alt={service.title}
                    width={800}
                    height={700}
                    className="w-full h-auto"
                    sizes="(max-width: 768px) 100vw, 800px"
                    priority
                  />
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.4}>
              <div className="bg-surface border-2 border-primary/30 rounded-xl p-10 mb-8 shadow-lg">
                <h2 className="text-3xl font-bold mb-8 gradient-text text-center">
                  المميزات والخدمات
                </h2>
                <ul className="space-y-5">
                  {service.features.map((feature, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-4 p-4 bg-background rounded-lg hover:bg-gradient-to-r hover:from-accent/5 hover:to-transparent transition-colors">
                      <span className="text-accent text-2xl font-bold mt-0.5">
                        ✓
                      </span>
                      <span className="text-text text-lg flex-1">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.6}>
              <div className="bg-gradient-to-r from-accent/10 via-primary/5 to-accent/10 border-2 border-accent/30 rounded-xl p-10 text-center shadow-lg">
                <h3 className="text-3xl font-bold mb-4 gradient-text">
                  جاهز للبدء؟
                </h3>
                <p className="text-text-muted mb-8 text-lg">
                  اتصل بنا الآن واحصل على استشارة مجانية
                </p>
                <a
                  href="/contact"
                  className="inline-block px-10 py-4 gradient-primary hover:opacity-90 text-white rounded-lg font-semibold text-lg transition-all shadow-lg shadow-accent/30 hover:shadow-xl transform hover:scale-105">
                  تواصل معنا
                </a>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
