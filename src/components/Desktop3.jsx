import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-react'
import extendedImg from '../assets/images/scrubber-extended.png'

gsap.registerPlugin(ScrollTrigger)

export default function Desktop3() {
  const sectionRef = useRef(null)
  const productRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        productRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
        }
      )
      gsap.utils.toArray('.d3-copy').forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            delay: i * 0.12,
            ease: 'power2.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
          }
        )
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="features"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0088FF]"
    >
      <div className="relative mx-auto grid max-w-[1440px] gap-10 px-5 py-16 sm:px-10 lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-6 lg:px-16 lg:py-20">
        <div className="d3-copy z-10 max-w-md lg:self-start lg:pt-8">
          <h2 className="font-display text-[clamp(1.75rem,4vw,2.5rem)] font-bold leading-tight text-white">
            Effortless Power
          </h2>
          <p className="mt-6 text-[16px] leading-[1.7] text-white/85">
            Tackle the toughest grime without breaking a sweat. Our advanced
            high-torque motor provides the mechanical force needed to eliminate
            stubborn lime scale, soap scum, and deep-set stains in seconds.
            Engineered with a durable, waterproof chassis, this scrubber turns
            hours of back-breaking manual labor into a few minutes of effortless
            gliding.
          </p>
        </div>

        <div className="relative z-20 mx-auto flex justify-center">
          <img
            ref={productRef}
            src={extendedImg}
            alt="Cordless electric spin scrubber with extendable pole"
            className="pointer-events-none h-auto w-[min(72vw,320px)] object-contain drop-shadow-xl lg:w-[340px]"
          />
        </div>

        <div className="d3-copy z-10 max-w-md lg:ml-auto lg:self-start lg:pt-8 lg:text-right">
          <h2 className="font-display text-[clamp(1.75rem,4vw,2.5rem)] font-bold leading-tight text-white">
            Versatile Reach
          </h2>
          <p className="mt-6 text-[16px] leading-[1.7] text-white/85">
            Reach every inch of your home without bending, kneeling, or climbing
            unstable ladders. The 54-inch telescopic handle adjusts instantly,
            allowing you to transition from scrubbing high ceiling corners to
            deep-cleaning behind heavy appliances with ease. Lightweight balance
            keeps long sessions comfortable.
          </p>

          <motion.a
            href="#brush-types"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="mt-10 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#1C1826] px-8 py-5 text-[16px] font-semibold text-white shadow-lg lg:mt-14"
          >
            View Features <ArrowUpRight size={18} />
          </motion.a>
        </div>
      </div>
    </section>
  )
}
