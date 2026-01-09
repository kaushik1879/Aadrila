import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import Logo from "./assets/images/logo.svg"

const App = () => {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 1400)
    return () => clearTimeout(t)
  }, [])

  return (
    <>
      <AnimatePresence>
        {!ready && (
          <motion.div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-white"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <motion.img
              src={Logo}
              layoutId="logo"
              className="w-[180px]"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {ready && (
        <>
          <Navbar />
          <Home />
        </>
      )}
    </>
  )
}

export default App
