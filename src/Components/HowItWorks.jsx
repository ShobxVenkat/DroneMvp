import { motion, useMotionValue, useTransform } from "framer-motion"
import { useState } from "react"
import "@fontsource/inter/500.css"
import "@fontsource/inter/700.css"
import "@fontsource/orbitron/700.css"

const steps = [
  "You schedule a drone cleaning.",
  "We deploy our drone to your site.",
  "Panels are cleaned in minutes, without ladders or manual labour."
]

export default function HowItWorks() {
  return (
    <section className="bg-[#05070f] text-white py-24 px-6 text-center relative overflow-hidden">
      {/* background accent glow */}
      <div className="absolute inset-0 bg-gradient-radial from-cyan-900/20 via-transparent to-transparent blur-3xl" />

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-4xl md:text-5xl font-orbitron font-bold mb-20 tracking-wide relative z-10
                   bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(0,255,255,0.3)]"
      >
        How It Works
      </motion.h2>

      <div className="flex flex-col md:flex-row justify-center items-center gap-10 relative z-10">
        {steps.map((step, i) => (
          <SpotlightCard key={i} delay={i * 0.2}>
            <p className="text-xl md:text-2xl font-inter font-semibold leading-relaxed 
              bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent 
              drop-shadow-[0_0_12px_rgba(0,255,255,0.25)]">
              {step}
            </p>
          </SpotlightCard>
        ))}
      </div>
    </section>
  )
}

function SpotlightCard({ children, delay = 0 }) {
  const [isHover, setHover] = useState(false)
  const [color, setColor] = useState("rgba(255,255,255,0.1)")
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const background = useTransform(
    [mouseX, mouseY],
    ([x, y]) =>
      `radial-gradient(600px circle at ${x}px ${y}px, ${color}, transparent 60%)`
  )

  const randomColor = () => {
    const colors = [
      "rgba(0, 255, 150, 0.25)",
      "rgba(0, 150, 255, 0.25)",
      "rgba(255, 0, 255, 0.25)",
      "rgba(255, 255, 0, 0.25)",
      "rgba(255, 100, 0, 0.25)"
    ]
    return colors[Math.floor(Math.random() * colors.length)]
  }

  return (
    <motion.div
      className="relative w-full md:w-[30%] h-[300px] rounded-3xl border border-white/10 bg-white/10 
        p-8 flex items-center justify-center overflow-hidden backdrop-blur-xl shadow-2xl 
        transition-all duration-300 hover:border-white/40 hover:scale-[1.05] hover:rotate-[0.5deg]"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6, ease: 'easeOut' }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        mouseX.set(e.clientX - rect.left)
        mouseY.set(e.clientY - rect.top)
        setHover(true)
      }}
      onMouseEnter={() => {
        setColor(randomColor())
        setHover(true)
      }}
      onMouseLeave={() => setHover(false)}
    >
      {/* spotlight layer */}
      <motion.div
        className="absolute inset-0 rounded-3xl pointer-events-none"
        style={{ background, opacity: isHover ? 1 : 0 }}
        transition={{ duration: 0.5 }}
      />

      {/* content */}
      <div className="relative z-10 flex items-center justify-center text-center px-4">
        {children}
      </div>
    </motion.div>
  )
}
