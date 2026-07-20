import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Truck, RefreshCw, BadgeCheck, ShieldCheck, Clock } from 'lucide-react'
import extendedImg from '../assets/images/scrubber-extended.png'

gsap.registerPlugin(ScrollTrigger)

const badges = [
  { icon: Truck, label: 'Quick\nDelivery' },
  { icon: RefreshCw, label: 'Easy\nReturns' },
  { icon: BadgeCheck, label: 'Quality\nAssured' },
  { icon: ShieldCheck, label: 'Secure\nPayment' },
  { icon: Clock, label: '24/7\nSupport' },
]

export default function Desktop4() {
  const sectionRef = useRef(null)
  const productRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        productRef.current,
        { x: -40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="support"
      ref={sectionRef}
      className="relative overflow-hidden bg-white"
    >
      {/* Soft blue dome — stays inside the section, no clipping badges */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[58%] bg-[#0088FF]"
        style={{
          borderBottomLeftRadius: '50% 28%',
          borderBottomRightRadius: '50% 28%',
        }}
      />

      <div className="relative mx-auto max-w-[1440px] px-5 pb-16 pt-10 sm:px-10 lg:px-16 lg:pb-20 lg:pt-12">
        <div className="relative mx-auto flex max-w-3xl justify-center">
          <img
            ref={productRef}
            src={extendedImg}
            alt="Cordless electric spin scrubber with extendable pole"
            className="pointer-events-none relative z-20 h-auto w-[min(78vw,420px)] object-contain drop-shadow-2xl"
          />
        </div>

        <div className="relative z-10 mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:mt-10 lg:grid-cols-5 lg:gap-6">
          {badges.map(({ icon: Icon, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="flex flex-col items-center gap-4 text-center"
            >
              <span className="grid h-[88px] w-[88px] place-items-center rounded-full bg-[#E4F1FF] sm:h-[100px] sm:w-[100px]">
                <Icon size={34} strokeWidth={1.75} className="text-[#0088FF]" />
              </span>
              <p className="font-display whitespace-pre-line text-[16px] font-semibold leading-tight text-[#1C1826] sm:text-[17px]">
                {label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
