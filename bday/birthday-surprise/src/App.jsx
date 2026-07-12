import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import FloatingHearts from './components/FloatingHearts'
import MusicToggle from './components/MusicToggle'
import Page1Question from './pages/Page1Question'
import Page2Tree from './pages/Page2Tree'
import Page3Teddy from './pages/Page3Teddy'
import Page4Feedback from './pages/Page4Feedback'
import FinalScreen from './pages/FinalScreen'

const PAGES = [Page1Question, Page2Tree, Page3Teddy, Page4Feedback, FinalScreen]

export default function App() {
  const [pageIndex, setPageIndex] = useState(0)
  const CurrentPage = PAGES[pageIndex]
  const goNext = () => setPageIndex((i) => Math.min(i + 1, PAGES.length - 1))

  return (
    <div className="relative min-h-screen w-full">
      <FloatingHearts />
      <MusicToggle />
      <AnimatePresence mode="wait">
        <motion.div
          key={pageIndex}
          initial={{ opacity: 0, filter: 'blur(8px)' }}
          animate={{ opacity: 1, filter: 'blur(0px)' }}
          exit={{ opacity: 0, filter: 'blur(8px)' }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
        >
          <CurrentPage onNext={goNext} />
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
