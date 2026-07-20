import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ShoppingCart, CircleUserRound } from 'lucide-react'
import heroImg from '../assets/images/scrubber-hero.png'
import StarBadge from './StarBadge'
import OrderButton from './OrderButton'

const navLinks = [
  { label: 'Features', href: '#features' },
  { label: 'Brush Types', href: '#brush-types' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Support', href: '#support' },
]

const textVariants = {
  hidden: { y: 40, opacity: 0 },
  show: (i = 0) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] },
  }),
}

export default function Hero() {
  const productRef = useRef(null)
  const starRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        productRef.current,
        { y: -80, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.1, ease: 'power3.out', delay: 0.2 }
      )
      gsap.to(productRef.current, {
        y: '+=12',
        duration: 2.6,
        delay: 1.4,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      })
      gsap.to(starRef.current, {
        rotate: 8,
        duration: 3.2,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <section className="relative overflow-hidden bg-white">
      <div className="relative mx-auto flex min-h-[100svh] max-w-[1440px] flex-col px-5 pt-6 sm:px-10 lg:px-16">
        <motion.nav
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-40 flex items-center justify-between"
        >
          <ul className="hidden items-center gap-8 md:flex lg:gap-10">
            {navLinks.map((link, i) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`text-[15px] transition-colors hover:text-[#1C1826] ${
                    i === 0 ? 'font-medium text-[#1C1826]' : 'text-[#6b6b75]'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#order" className="font-display text-lg font-semibold text-[#1C1826] md:hidden">
            Spin Scrubber
          </a>
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Cart"
              className="grid h-11 w-11 place-items-center rounded-full bg-[#F1F1F3] transition-transform hover:scale-105 active:scale-95"
            >
              <ShoppingCart size={18} strokeWidth={1.75} />
            </button>
            <button
              type="button"
              aria-label="Account"
              className="grid h-11 w-11 place-items-center rounded-full bg-[#F1F1F3] transition-transform hover:scale-105 active:scale-95"
            >
              <CircleUserRound size={18} strokeWidth={1.75} />
            </button>
          </div>
        </motion.nav>

        <div className="relative z-10 grid flex-1 grid-cols-1 items-center gap-6 pb-24 pt-8 lg:grid-cols-[minmax(320px,46%)_minmax(0,54%)] lg:gap-8 lg:pb-28 lg:pt-4">
          <div className="relative z-30 max-w-xl pr-2">
            <motion.h1
              initial="hidden"
              animate="show"
              className="font-display text-[clamp(2.5rem,6.5vw,4.75rem)] leading-[0.95] tracking-tight text-[#1C1826]"
            >
              <motion.span custom={0} variants={textVariants} className="block whitespace-nowrap">
                Clean Smarter
              </motion.span>
              <motion.span custom={1} variants={textVariants} className="block whitespace-nowrap">
                Reach Further
              </motion.span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="mt-8 max-w-sm text-[17px] leading-relaxed text-[#4a4a52] lg:mt-24"
            >
              Revolutionize your home maintenance with the Cordless Electric Spin
              Scrubber. Effortless results for every surface, from tiles to tight
              corners.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.5 }}
              className="mt-8 lg:mt-10"
            >
              <OrderButton />
            </motion.div>
          </div>

          <div className="relative mx-auto flex min-h-[420px] w-full items-center justify-center overflow-visible lg:min-h-[580px] lg:justify-end">
            <div
              aria-hidden
              className="pointer-events-none absolute bottom-2 left-1/2 z-0 h-[min(70vw,480px)] w-[min(70vw,480px)] -translate-x-1/2 rounded-full bg-[#0088FF] lg:bottom-6 lg:left-[60%] lg:h-[520px] lg:w-[520px]"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-4 left-1/2 z-0 h-[min(80vw,560px)] w-[min(80vw,560px)] -translate-x-1/2 rounded-full border-2 border-[#237AEB] lg:bottom-0 lg:left-[60%] lg:h-[600px] lg:w-[600px]"
            />

            <img
              ref={productRef}
              src={heroImg}
              alt="Cordless electric spin scrubber"
              className="pointer-events-none relative z-20 -mb-4 h-auto w-[min(110%,580px)] max-w-none object-contain drop-shadow-2xl lg:-mb-6 lg:w-[min(100%,640px)]"
            />

            <motion.div
              ref={starRef}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.6, ease: 'backOut' }}
              className="absolute bottom-[6%] right-0 z-30 sm:right-[4%] lg:bottom-[10%] lg:right-[2%]"
            >
              <StarBadge size={140}>
                7-in-1
                <br />
                Tools
              </StarBadge>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
