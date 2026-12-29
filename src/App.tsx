import { useCallback, useEffect, useRef, useState } from "react"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Biography from "./components/Biography"
import Architecture from "./components/Architecture"
import SelectedWork from "./components/SelectedWork"
import Labs from "./components/Labs"
import Experience from "./components/Experience"
import TechArsenal from "./components/TechArsenal"
import Footer from "./components/Footer"
import { EmailModal } from "./components/EmailModal"
import { Toast } from "./components/Toast"
import { CONTACT } from "./data/stack"
import { useDocumentMeta } from "./lib/useDocumentMeta"
import { useScrollReveal } from "./lib/useScrollReveal"

function App() {
  useDocumentMeta({
    title: "Chairil Rafi Purnama — Senior Full Stack Engineer & Solution Architect",
    description:
      "End-to-end engineering across web, mobile, and distributed backends. Turning complex workflows into fast, reliable production systems.",
    canonical: "https://chairil.net/",
  })
  useScrollReveal()

  const [emailOpen, setEmailOpen] = useState(false)
  const [toastMsg, setToastMsg] = useState<string | null>(null)
  const toastTimer = useRef<number | null>(null)

  const notify = useCallback((msg: string) => {
    setToastMsg(msg)
    if (toastTimer.current) window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToastMsg(null), 2500)
  }, [])

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current)
    }
  }, [])

  const copyText = useCallback(
    (text: string) => {
      if (navigator.clipboard?.writeText) {
        navigator.clipboard
          .writeText(text)
          .then(() => notify(`Copied: ${text}`))
          .catch(() => notify(text))
      } else {
        notify(text)
      }
    },
    [notify],
  )

  const handleOpenEmail = useCallback(() => {
    copyText(CONTACT.email)
    setEmailOpen(true)
  }, [copyText])

  return (
    <div className="min-h-screen bg-[#EDEDED] font-sans text-[#111111] selection:bg-[#111111] selection:text-white">
      <Navbar onOpenEmail={handleOpenEmail} />
      <main>
        <Hero />
        <Biography />
        <Architecture />
        <SelectedWork />
        <Labs />
        <Experience onNotify={notify} />
        <TechArsenal />
      </main>
      <Footer onCopy={copyText} />
      <EmailModal open={emailOpen} onClose={() => setEmailOpen(false)} onCopy={copyText} />
      <Toast message={toastMsg} />
    </div>
  )
}

export default App
