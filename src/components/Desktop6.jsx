import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import heroImg from '../assets/images/scrubber-hero.png'
import OrderButton from './OrderButton'
import StarBadge from './StarBadge'

const rows = [
  {
    title: 'Dome brush for corners',
    body: 'Curve into grout lines, faucet bases, and tight shower edges where flat pads can\'t reach.',
  },
  {
    title: 'Flat brush for floors & tile',
    body: 'Cover large bathroom and kitchen surfaces quickly with high-torque spin and even pressure.',
  },
  {
    title: 'Soft pad for delicate finishes',
    body: 'Clean glass, painted cabinets, and polished fixtures without scratching the surface.',
  },
]

export default function Desktop6() {
  const productRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        productRef.current,
        { opacity: 0, y: -30 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
      )
    })
    return () => ctx.revert()
  }, [])

  return (
    <section id="brush-types" className="overflow-hidden bg-white">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-16 sm:px-10 lg:grid-cols-[minmax(240px,0.9fr)_1.1fr] lg:items-center lg:gap-16 lg:px-16 lg:py-24">
        <div className="relative flex justify-center lg:justify-start">
          <div
            aria-hidden
            className="pointer-events-none absolute -left-10 top-10 h-64 w-64 rounded-full bg-[#E4F1FF] blur-3xl"
          />
          <img
            ref={productRef}
            src={heroImg}
            alt="Cordless electric spin scrubber brush head"
            className="pointer-events-none relative z-10 h-auto w-[min(88vw,420px)] object-contain drop-shadow-xl lg:w-full lg:max-w-[480px]"
          />
        </div>

        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-md"
          >
            <h2 className="font-display text-[clamp(1.85rem,4vw,2.5rem)] font-semibold leading-tight text-[#1C1826]">
              One scrubber.
              <br />
              Seven brush options.
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-[#4a4a52]">
              Swap heads to match the job — from bathroom tile to kitchen grease —
              without buying a different tool for every room.
            </p>
          </motion.div>

          <ul className="mt-10 space-y-5">
            {rows.map((row, i) => (
              <motion.li
                key={row.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.45 }}
                className="border-b border-[#ececf0] pb-5 last:border-0"
              >
                <p className="font-display text-[20px] font-semibold text-[#0088FF]">
                  {row.title}
                </p>
                <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-[#4a4a52]">
                  {row.body}
                </p>
              </motion.li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap items-center gap-10">
            <OrderButton />
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 180, damping: 14, delay: 0.2 }}
              className="shrink-0"
            >
              <StarBadge size={132}>
                7-in-1
                <br />
                Kit
              </StarBadge>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
