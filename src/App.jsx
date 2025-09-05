import React from 'react'
import gsap from 'gsap'
import { ReactLenis } from 'lenis/react'
import { useEffect, useRef } from 'react'
import Hero from './components/Hero'
import TextFirst from './components/TextFirst'
import Footer from './components/Footer'
const App = () => {
  const lenisRef = useRef();
  useEffect(() => {
    function update(time) {
      lenisRef.current?.lenis?.raf(time * 1000)
    }
  
    gsap.ticker.add(update)
  
    return () => gsap.ticker.remove(update)
  }, [])
  return (
    <>
      <ReactLenis
        root
        options={{
          autoRaf: false,
          duration: 3.0,         // slows down scroll duration, can go up to 3
          easing: (t) => 1 - Math.pow(1 - t, 3), // ease-out cubic
          smoothWheel: true,
          smoothTouch: false,
        }}
        ref={lenisRef}
      />
      <Hero />
      <TextFirst />
      <div className='w-full h-[80dvh] bg-black'></div>
      {/* Adding a spacer div to ensure the footer is visible */}
      <Footer />
    </>
  )
}

export default App