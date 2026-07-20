import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import heroImg from '../assets/images/scrubber-hero.png'
import StarBadge from './StarBadge'
import OrderButton from './OrderButton'

const textVariants = {
  hidden: { y: 40, opacity: 0 },
  show: (i = 0) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] },
  }),
}

export default function Desktop7() {
  const productRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        productRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.15 }
      )
    })
    return () => ctx.revert()
  }, [])

  return (
    <section id="order" className="relative overflow-hidden bg-white">
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-[40%] left-1/2 h-[min(85vw,720px)] w-[min(85vw,720px)] -translate-x-1/2 rounded-full border-2 border-[#237AEB]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-[20%] left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-[#0088FF]/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 py-16 sm:px-10 lg:px-16 lg:py-24">
        <motion.h2
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="font-display text-center text-[clamp(2.5rem,7vw,5rem)] leading-[0.95] tracking-tight text-[#1C1826]"
        >
          <motion.span custom={0} variants={textVariants} className="block">
            Clean Smarter
          </motion.span>
          <motion.span custom={1} variants={textVariants} className="block">
            Reach Further
          </motion.span>
        </motion.h2>

        <div className="mt-12 grid items-center gap-10 lg:mt-16 lg:grid-cols-[minmax(200px,280px)_1fr_minmax(200px,280px)]">
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="mx-auto hidden lg:block"
          >
            <StarBadge size={150}>
              7-in-1
              <br />
              Tools
            </StarBadge>
          </motion.div>

          <div className="relative mx-auto flex max-w-lg flex-col items-center">
            <img
              ref={productRef}
              src={heroImg}
              alt="Cordless electric spin scrubber"
              className="pointer-events-none relative z-10 h-auto w-full max-w-[420px] object-contain drop-shadow-2xl"
            />
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25, duration: 0.5 }}
              className="mt-8 max-w-sm text-center text-[17px] leading-relaxed text-[#4a4a52]"
            >
              Revolutionize your home maintenance with the Cordless Electric Spin
              Scrubber. Effortless results for every surface, from tiles to tight
              corners.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mx-auto"
          >
            <StarBadge size={150}>
              Free
              <br />
              Shipping
            </StarBadge>
          </motion.div>
        </div>

        <div id="reviews" className="mt-12 flex flex-col items-center gap-6 lg:mt-14">
          <p className="max-w-md text-center text-[15px] text-[#6b6b75]">
            Trusted by home cleaners who want professional results without the strain.
          </p>
          <OrderButton />
        </div>
      </div>
    </section>
  )
}
