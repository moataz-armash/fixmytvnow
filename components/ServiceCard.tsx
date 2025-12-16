import Link from 'next/link'

interface ServiceCardProps {
  title: string
  description: string
  icon: string
  href: string
  gradient: string
}

export default function ServiceCard({ title, description, icon, href, gradient }: ServiceCardProps) {
  return (
    <Link href={href}>
      <div className={`group relative bg-surface border-2 border-primary/20 rounded-xl p-8 hover:border-accent transition-all duration-300 transform hover:scale-[1.02] hover:shadow-xl shadow-md ${gradient}`}>
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl"></div>
        <div className="relative z-10">
          <div className="text-6xl mb-5">{icon}</div>
          <h3 className="text-2xl font-bold text-primary mb-4 group-hover:gradient-text transition-all">
            {title}
          </h3>
          <p className="text-text-muted leading-relaxed text-base mb-6">
            {description}
          </p>
          <div className="mt-6 text-accent font-semibold flex items-center gap-2 text-lg">
            <span>المزيد</span>
            <span className="transform group-hover:translate-x-[-5px] transition-transform">←</span>
          </div>
        </div>
      </div>
    </Link>
  )
}


