import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import Footer from "@/components/Footer";

// This is a Server Component by default in App Router - SSR is automatic
async function getServices() {
  // In a real app, this could fetch from an API or database
  // For now, we'll return static data
  return [
    {
      id: "receivers",
      title: "تركيب ريسيفيرات ودشوش",
      description:
        "خدمة احترافية لتركيب وتجهيز أجهزة الاستقبال والأطباق الفضائية بأحدث التقنيات",
      icon: "📡",
      href: "/services/receivers",
      gradient: "hover:from-primary/10 hover:to-secondary",
      imageUrl:
        "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&h=400&fit=crop",
    },
    {
      id: "repair",
      title: "تصليح شاشات",
      description:
        "إصلاح شامل لجميع أنواع الشاشات والتلفزيونات بخبرة عالية وأسعار منافسة",
      icon: "🖥️",
      href: "/services/repair",
      gradient: "hover:from-accent/10 hover:to-secondary",
      imageUrl:
        "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=400&fit=crop",
    },
    {
      id: "subscription",
      title: "اشتراكات beIN SPORTS",
      description:
        "اشتراكات حصرية لقنوات beIN SPORTS بأسعار مميزة وضمان على الخدمة",
      icon: "⚽",
      href: "/services/subscription",
      gradient: "hover:from-primary/10 hover:to-accent/10",
      imageUrl:
        "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=400&fit=crop",
    },
  ];
}

export default async function Home() {
  const services = await getServices();

  return (
    <>
      <Header />
      <Hero />
      <section id="services" className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            خدماتنا
          </h2>
          <div className="w-32 h-1.5 bg-gradient-to-r from-primary via-accent to-primary mx-auto mb-6 rounded-full"></div>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            نقدم حلولاً شاملة ومهنية لجميع احتياجاتك في عالم التلفزيون والأقمار
            الصناعية
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.id} {...service} />
          ))}
        </div>
      </section>
      <Footer />
    </>
  );
}
