import Header from '@/components/Header'
import Footer from '@/components/Footer'

// Server Component - SSR by default
async function getServiceData() {
  return {
    title: 'تصليح شاشات',
    description: 'إصلاح شامل لجميع أنواع الشاشات والتلفزيونات بخبرة عالية وأسعار منافسة',
    icon: '🖥️',
    features: [
      'إصلاح جميع أنواع الشاشات (LED, LCD, OLED, QLED)',
      'استبدال الشاشات المكسورة',
      'إصلاح مشاكل الصورة والصوت',
      'صيانة لوحات التحكم والدوائر الإلكترونية',
      'خدمة منزلية أو في الورشة',
      'ضمان على جميع أعمال الإصلاح'
    ]
  }
}

export default async function RepairService() {
  const service = await getServiceData()

  return (
    <>
      <Header />
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="text-7xl mb-6">{service.icon}</div>
              <h1 className="text-5xl font-bold mb-4 gradient-text">
                {service.title}
              </h1>
              <div className="w-32 h-1.5 bg-gradient-to-r from-primary via-accent to-primary mx-auto mb-6 rounded-full"></div>
              <p className="text-xl text-text-muted max-w-2xl mx-auto">
                {service.description}
              </p>
            </div>

            <div className="bg-surface border-2 border-primary/30 rounded-xl p-10 mb-8 shadow-lg">
              <h2 className="text-3xl font-bold mb-8 gradient-text text-center">المميزات والخدمات</h2>
              <ul className="space-y-5">
                {service.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-4 p-4 bg-background rounded-lg hover:bg-gradient-to-r hover:from-accent/5 hover:to-transparent transition-colors">
                    <span className="text-accent text-2xl font-bold mt-0.5">✓</span>
                    <span className="text-text text-lg flex-1">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gradient-to-r from-accent/10 via-primary/5 to-accent/10 border-2 border-accent/30 rounded-xl p-10 text-center shadow-lg">
              <h3 className="text-3xl font-bold mb-4 gradient-text">جاهز للبدء؟</h3>
              <p className="text-text-muted mb-8 text-lg">اتصل بنا الآن واحصل على استشارة مجانية</p>
              <a 
                href="/contact" 
                className="inline-block px-10 py-4 gradient-primary hover:opacity-90 text-white rounded-lg font-semibold text-lg transition-all shadow-lg shadow-accent/30 hover:shadow-xl transform hover:scale-105"
              >
                تواصل معنا
              </a>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

