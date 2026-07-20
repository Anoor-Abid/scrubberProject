import { motion } from 'framer-motion'
import wallImg from '../assets/images/wall.png'
import usbImg from '../assets/images/usb.png'
import replaceImg from '../assets/images/replace.png'
import motorImg from '../assets/images/motor.png'
import extendedImg from '../assets/images/scrubber-extended.png'
import OrderButton from './OrderButton'
import StarBadge from './StarBadge'

const features = [
  {
    img: usbImg,
    title: 'Type-C Fast\nCharging',
    caption: 'Power up quickly\nfor 90+ mins of use',
  },
  {
    img: replaceImg,
    title: 'Replaceable\nHeads',
    caption: 'Multi-surface\ncleaning versatility',
  },
  {
    img: wallImg,
    title: 'Easy Wall\nStorage',
    caption: 'Space-saving\nheavy-duty hook',
  },
  {
    img: motorImg,
    title: 'High-Torque\nMotor',
    caption: 'Maximum power\nfor deep stains',
  },
]

const highlights = [
  {
    title: 'Built for daily bathrooms',
    body: 'IPX7 sealing means you can scrub wet tile, shower glass, and tubs without worrying about water damage.',
  },
  {
    title: 'Swap heads in seconds',
    body: 'Flat brushes for floors, dome heads for corners, and soft pads for delicate surfaces — all click on fast.',
  },
  {
    title: 'Charge once, clean longer',
    body: 'USB-C charging and a long-life battery keep the scrubber ready for full weekend deep cleans.',
  },
]

export default function Desktop5() {
  return (
    <section className="overflow-hidden bg-white">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 lg:px-16 lg:py-24">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-display mx-auto max-w-3xl text-center text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[0.95] tracking-tight text-[#1C1826] lg:text-right"
        >
          Engineered for Efficiency
        </motion.h2>

        <div className="mt-14 grid items-start gap-10 lg:mt-20 lg:grid-cols-[1fr_auto_1fr] lg:gap-6">
          <div className="grid grid-cols-2 gap-8 sm:gap-10 lg:gap-y-16">
            {features.slice(0, 2).map((f, i) => (
              <Feature key={f.title} {...f} delay={i * 0.1} />
            ))}
          </div>

          <motion.img
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.6 }}
            src={extendedImg}
            alt="Cordless electric spin scrubber"
            className="mx-auto h-auto w-[140px] object-contain sm:w-[158px] lg:mt-6"
          />

          <div className="grid grid-cols-2 gap-8 sm:gap-10 lg:gap-y-16">
            {features.slice(2).map((f, i) => (
              <Feature key={f.title} {...f} delay={0.2 + i * 0.1} />
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35, duration: 0.5 }}
          className="mt-12 flex justify-center lg:mt-16"
        >
          <span className="inline-block max-w-3xl rounded-full bg-[#E4F1FF] px-5 py-3 text-center text-[14px] font-semibold text-[#0B4C91] sm:px-6 sm:text-[15px]">
            Designed with an IPX7 waterproof rating for safe bathroom cleaning.
          </span>
        </motion.div>

        <div className="mt-20 grid gap-10 border-t border-[#e8e8ec] pt-16 lg:mt-28 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16 lg:pt-20">
          <div>
            <h3 className="font-display text-[clamp(1.75rem,3.5vw,2.25rem)] font-semibold leading-tight text-[#1C1826]">
              Everything you need
              <br />
              for a spotless home
            </h3>
            <ul className="mt-10 space-y-8">
              {highlights.map((item, i) => (
                <motion.li
                  key={item.title}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.45 }}
                  className="max-w-xl"
                >
                  <p className="font-display text-[20px] font-semibold text-[#0088FF]">
                    {item.title}
                  </p>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#4a4a52]">
                    {item.body}
                  </p>
                </motion.li>
              ))}
            </ul>
            <div className="mt-12">
              <OrderButton />
            </div>
          </div>

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 180, damping: 16 }}
            className="mx-auto lg:mb-4"
          >
            <StarBadge size={160}>
              90+
              <br />
              mins
            </StarBadge>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function Feature({ img, title, caption, delay }) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className="flex flex-col items-center text-center"
    >
      <img
        src={img}
        alt={title.replace(/\n/g, ' ')}
        className="h-[140px] w-auto object-contain sm:h-[170px]"
      />
      <figcaption className="mt-4">
        <p className="font-display whitespace-pre-line text-[17px] font-bold leading-tight text-[#0088FF] sm:text-[19px]">
          {title}
        </p>
        <p className="mt-1 whitespace-pre-line text-[13px] leading-snug text-[#6b6b75]">
          {caption}
        </p>
      </figcaption>
    </motion.figure>
  )
}
