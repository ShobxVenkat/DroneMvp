import { motion, useMotionValue, useTransform } from "framer-motion"
import { useState } from "react"
import "@fontsource/inter/500.css"
import "@fontsource/inter/700.css"
import "@fontsource/orbitron/700.css"

const points = [
  "No risk of damage or worker injury",
  "Water-efficient, eco-friendly method",
  "5× faster cleaning for large-scale solar setups"
]

export default function WhyDrones() {
  return (
    <section className="relative bg-[#05070f] text-white py-28 px-6 overflow-hidden">
      {/* background aura */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/20 via-transparent to-purple-900/10 blur-3xl" />

      {/* heading */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative text-4xl md:text-5xl font-orbitron font-bold mb-20 text-center 
        bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent 
        tracking-wide drop-shadow-[0_0_20px_rgba(0,255,255,0.25)]"
      >
        Why Choose Drones?
      </motion.h2>

      {/* cards */}
      <div className="relative flex flex-col md:flex-row justify-center items-center gap-10 z-10">
        {points.map((point, i) => (
          <SpotlightCard key={i} delay={i * 0.2}>
           <motion.p
  className="text-xl md:text-2xl  font-bold tracking-wide leading-snug 
  bg-gradient-to-r  from-yellow-400 via-orange-500 to-red-600  
  bg-clip-text text-transparent text-center max-w-[260px] drop-shadow-[0_0_20px_rgba(0,255,255,0.25)]"
  whileHover={{
    scale: 1.1,
    textShadow: "0px 0px 30px rgba(0,255,255,0.5)",
  }}
  transition={{ type: 'spring', stiffness: 200 }}
>
  {point}
</motion.p>

          </SpotlightCard>
        ))}
      </div>
    </section>
  )
}

function SpotlightCard({ children, delay = 0 }) {
  const [isHover, setHover] = useState(false)
  const [color, setColor] = useState("rgba(255,255,255,0.15)")
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const background = useTransform(
    [mouseX, mouseY],
    ([x, y]) =>
      `radial-gradient(600px circle at ${x}px ${y}px, ${color}, transparent 70%)`
  )

  const randomColor = () => {
    const colors = [
      "rgba(0, 255, 200, 0.25)",
      "rgba(0, 150, 255, 0.25)",
      "rgba(255, 0, 200, 0.25)",
      "rgba(255, 255, 100, 0.25)",
      "rgba(255, 80, 80, 0.25)"
    ]
    return colors[Math.floor(Math.random() * colors.length)]
  }

  return (
    <motion.div
      className="relative w-full md:w-[30%] h-[260px] rounded-3xl border border-white/10 
      bg-white/[0.08] p-10 flex items-center justify-center overflow-hidden 
      backdrop-blur-2xl shadow-[0_0_35px_rgba(0,0,0,0.3)] 
      transition-all duration-300 hover:scale-[1.06] hover:border-white/30"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6 }}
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
      {/* spotlight effect */}
      <motion.div
        className="absolute inset-0 rounded-3xl pointer-events-none"
        style={{ background, opacity: isHover ? 1 : 0 }}
        transition={{ duration: 0.4 }}
      />

      {/* subtle moving gradient overlay */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent opacity-0 hover:opacity-20 transition-opacity duration-500 rounded-3xl"
        animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
        transition={{ repeat: Infinity, duration: 5, ease: "linear" }}
      />

      <div className="relative z-10 flex items-center justify-center text-center">
        {children}
      </div>
    </motion.div>
  )
}
