import React from 'react'
import assets from '../assets/assets'
import Titel from './Titel'
import ServiceCard from  './ServiceCard'
import { motion } from 'motion/react'

function Service() {

    const servicesData = [
        {
            title: 'Content Marketing',
            description: 'Create and distribute valuable, relevant, and consistent content to attract and retain a clearly defined audience.',
            icon: assets.ads_icon
        },
        {
            title: 'Advertising',
            description: 'Craft compelling ad campaigns that captivate your audience and boost your brand visibility.',
            icon: assets.marketing_icon,
        },
        {
            title: 'Content writing',
            description: 'Create and distribute valuable, relevant, and consistent content to attract and retain a clearly defined audience.',
            icon: assets.content_icon,
        },
        {
            title: 'Social Media ',
            description: 'Leverage the power of social media platforms to connect with your audience, build brand awareness, and drive engagement.',
            icon: assets.social_icon
        },
    ]
  return (
    <motion.div 
        initial='hidden'
        whileInView='visible'
        viewport={{once:true}}
        transition={{staggerChildren:0.2}}
    id='services' className='relative flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white'>

        <img src={assets.bgImage2} alt=""  className='absolute -top-110 -left-70 -z-1 dark:hidden'/>

        <Titel  tital='How can we help?' desc='From strategy to excution, we craft digital solution that move your business forward.'/>

        <div className='flex flex-col md:grid grid-cols-2'>
            {servicesData.map((services, index) => (
                // console.log(services)
                <ServiceCard  key={index} services={services} index={index}/>
                
                // <ServiceCard key={index} services={services} index={index}/>
            ))}
        </div>
    </motion.div>
  )
}

export default Service