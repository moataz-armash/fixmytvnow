import Header from '@/components/Header'
import Hero from '@/components/Hero'
import ServiceCard from '@/components/ServiceCard'
import Footer from '@/components/Footer'

// This is a Server Component by default in App Router - SSR is automatic
async function getServices() {
  // In a real app, this could fetch from an API or database
  // For now, we'll return static data
  return [
    {
      id: 'receivers',
      title: 'تركيب ريسيفيرات ودشوش',
      description: 'خدمة احترافية لتركيب وتجهيز أجهزة الاستقبال والأطباق الفضائية بأحدث التقنيات',
      icon: '📡',
      href: '/services/receivers',
      gradient: 'hover:from-primary/10 hover:to-secondary'
    },
    {
      id: 'repair',
      title: 'تصليح شاشات',
      description: 'إصلاح شامل لجميع أنواع الشاشات والتلفزيونات بخبرة عالية وأسعار منافسة',
      icon: '🖥️',
      href: '/services/repair',
      gradient: 'hover:from-accent/10 hover:to-secondary'
    },
    {
      id: 'subscription',
      title: 'اشتراكات BN Sport',
      description: 'اشتراكات حصرية لقنوات BN Sport بأسعار مميزة وضمان على الخدمة',
      icon: '⚽',
      href: '/services/subscription',
      gradient: 'hover:from-primary/10 hover:to-accent/10'
    }
  ]
}

export default async function Home() {
  const services = await getServices()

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
            نقدم حلولاً شاملة ومهنية لجميع احتياجاتك في عالم التلفزيون والأقمار الصناعية
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service) => (
            <ServiceCard key={service.id} {...service} />
          ))}
        </div>
      </section>
      <Footer />
    </>
  )
}

