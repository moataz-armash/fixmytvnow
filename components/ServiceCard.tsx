"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: string;
  href: string;
  gradient: string;
  imageUrl?: string;
}

export default function ServiceCard({
  title,
  description,
  icon,
  href,
  gradient,
  imageUrl,
}: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}>
      <Link href={href}>
        <div
          className={`group relative bg-surface border-2 border-primary/20 rounded-xl p-8 hover:border-accent transition-all duration-300 transform hover:scale-[1.02] hover:shadow-xl shadow-md ${gradient} overflow-hidden`}>
          {/* {imageUrl && (
            <div className="absolute top-0 right-0 w-32 h-32 opacity-10 group-hover:opacity-20 transition-opacity overflow-hidden rounded-lg">
              <Image
                src={imageUrl}
                alt={title}
                fill
                sizes="128px"
                className="object-cover"
                unoptimized
              />
            </div>
          )} */}
          <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl"></div>
          <div className="relative z-10">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="text-6xl mb-5 inline-block">
              {icon}
            </motion.div>
            <h3 className="text-2xl font-bold text-primary mb-4 group-hover:gradient-text transition-all">
              {title}
            </h3>
            <p className="text-text-muted leading-relaxed text-base mb-6">
              {description}
            </p>
            <div className="mt-6 text-accent font-semibold flex items-center gap-2 text-lg">
              <span>المزيد</span>
              <motion.span
                className="inline-block"
                whileHover={{ x: -5 }}
                transition={{ type: "spring", stiffness: 400 }}>
                ←
              </motion.span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
