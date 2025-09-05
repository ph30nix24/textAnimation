import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger, SplitText } from 'gsap/all'
import React from 'react'
gsap.registerPlugin(ScrollTrigger, SplitText)
const TextFirst = () => {
  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.paraContainer',
        start: 'center center',
        end: '+=1000',
        scrub: true,
        pin: true,
        // pinSpacing: true
      },
    })
    const chars = new SplitText('.paragraph', { type: 'words' })
    gsap.set(chars.words, { color: 'white', backgroundColor: 'transparent', marginBottom: '8px', borderRadius: '12px', })
    tl.from(chars.words, {
      color: '#09090b',
      backgroundColor: '#09090b',
      stagger: 0.05,
      ease: 'power1.out',
    })
    tl.to(chars.words,{
      color: '#09090b',
      backgroundColor: '#09090b',
      stagger: 0.05,
      ease: 'power1.out',
    })
})
  return (
    <div className='w-full min-h-screen  bg-black text-white flex justify-center items-center'>
      <div className='w-full bg-black text-white flex justify-center items-center paraContainer flex-col'>
        <p className='text-4xl text-center px-20 max-w-2/3 leading-relaxed font-semibold paragraph font-para'>
          Creativity is the ability to think beyond the ordinary, transforming imagination into reality. It fuels innovation, drives problem-solving, and brings fresh perspectives to everyday life. Whether expressed through art, writing, design, or invention, creativity allows individuals to explore new ideas and challenge existing norms. It is not limited to any one field but thrives in diverse environments where curiosity is encouraged. True creativity often emerges when freedom meets discipline, allowing unique thoughts to flourish. It inspires change, evokes emotion, and adds beauty to the world. In every corner of life, creativity lights the way for progress and personal expression.
        </p>
      </div>
    </div>
  )
}

export default TextFirst