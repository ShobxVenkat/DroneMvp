import HowItWorks from "./Components/HowItWorks"
import Contact from "./Components/Contact"
import Hero from "./Components/ Hero"
import WhyDrones from "./Components/WhyDrones"

export default function App() {
  return (
    <main className="overflow-x-hidden">
      <Hero />
      <HowItWorks />
      <WhyDrones />
      <Contact />
    </main>
  )
}
