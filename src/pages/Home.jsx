import { useEffect } from 'react'
import { motion } from 'framer-motion'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import About from '../components/About'
import Projects from '../components/Projects'
import Marquee from '../components/Marquee'
import Connect from '../components/Connect'
import Footer from '../components/Footer'

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.4 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
}

export default function Home() {
  // #region agent log
  useEffect(() => {
    return () => {
      fetch('http://127.0.0.1:7865/ingest/a9c9caa1-2f44-4356-ad7e-3f0d8fa83502',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'fee14c'},body:JSON.stringify({sessionId:'fee14c',location:'Home.jsx:unmount',message:'Home unmounting',data:{},timestamp:Date.now(),hypothesisId:'A',runId:'pre-fix'})}).catch(()=>{});
    };
  }, []);
  // #endregion

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      onAnimationComplete={(definition) => {
        // #region agent log
        fetch('http://127.0.0.1:7865/ingest/a9c9caa1-2f44-4356-ad7e-3f0d8fa83502',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'fee14c'},body:JSON.stringify({sessionId:'fee14c',location:'Home.jsx:onAnimationComplete',message:'Home animation completed',data:{definition},timestamp:Date.now(),hypothesisId:'A',runId:'pre-fix'})}).catch(()=>{});
        // #endregion
      }}
    >
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Marquee />
        <Connect />
      </main>
      <Footer />
    </motion.div>
  )
}
