import React from 'react'
import assets from '../assets/assets'
import { motion } from 'motion/react'

const Hero = () => {
  return (
    <div className='flex flex-col items-center gap-6 py-20 px-4 sm:px-12 lg:px-24 xl:px-40 text-center w-full overflow-hidden text-gray-700 dark:text-white'>
        
        <motion.div 
          initial={{y: 50, opacity: 0}}
          whileInView={{opacity:1, y:0}}
          transition={{duration: 0.6, delay: '0.7'}}
          viewport={{once:'true'}}
        className='inline-flex items-center gap-2 border border-gray-300 p-1.5 pr-4 rounded-full'> 
            <img className='w-20' src={assets.group_profile} alt=""/>
            <p className='text-xs font-medium'> Trusted By 10k people</p>
        </motion.div>
        <motion.h1 
          initial={{y: 40, opacity: 0}}
          whileInView={{opacity:1, y:0}}
          transition={{duration: 0.6, delay: '0.8'}}
          viewport={{once:'true'}}
          className='text-4-1 sm:text-5xl md:text-6xl xl:text-[84px] font-medium xl:leading-23.75 max-w-5xl'> Turning imagination into <span className='bg-linear-to-r from-[#5044E5] to [#4d8cea] bg-clip-text text-transparent'>digital</span> impact.</motion.h1>

        <motion.p 
          initial={{y: 40, opacity: 0}}
          whileInView={{opacity:1, y:0}}
          transition={{duration: 0.6, delay: '0.9'}}
          viewport={{once:'true'}}
        className='text-sm sm:text-lg font-medium text-gray-500 dark:text-white/75 max-w-4/5 sm:max-w-lg pb-3'>Creating meaningful connection and turning big ideas into interactive digital experience.</motion.p>

        <motion.div
          initial={{y: 40, opacity: 0}}
          whileInView={{opacity:1, y:0}}
          transition={{duration: 0.6, delay: '1.5'}}
          viewport={{once:'true'}}
        className='reletive '>
            <img src={assets.hero_img} alt="" className='w-full max-w-6xl' />
             <img src={assets.bgImage1} alt="" className=' absolute w-4xl h-3xl ml-90 -top-40 sm: -top100 sm:right-70 dark:hidden -z-1' />
        </motion.div>
    </div>
  )
}

export default Hero
