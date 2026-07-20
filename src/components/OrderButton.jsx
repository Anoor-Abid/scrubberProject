import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

export default function OrderButton({ href = '#order', children = 'Order Now', className = '' }) {
  return (
    <motion.a
      href={href}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      className={`inline-flex items-center justify-center gap-1 rounded-full bg-[#1C1826] px-8 py-5 text-[16px] font-semibold text-white shadow-lg transition-colors hover:bg-[#2a2438] ${className}`}
    >
      {children} <ArrowUpRight size={18} />
    </motion.a>
  )
}
