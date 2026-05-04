import React from 'react'
import Titel from './Titel'
import assets from '../assets/assets'
import toast from 'react-hot-toast';
import { motion } from 'motion/react'

const Contect = () => {

const onSubmit = async (event) => {
    event.preventDefault();
   const fromData = new FormData(event.target);
    fromData.append("access_key", "b963837b-4ecd-4667-9fb0-e510fcc337c3");
    try {
        const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: fromData
    });

    const data = await response.json();

    if (data.success) {
     toast.success("Thank your submision");
      event.target.reset();
    } else {
      toast.error(data.message)
    }
        
    } catch (error) {
        toast.error(error.message)
    }
    
  };

    
    return (
        <motion.div 
        initial='hidden'
        whileInView='visible'
        viewport={{once:true}}
        transition={{staggerChildren:0.2}}
        id='contect-us' className='flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px40 pt-30 text-gray-700 dark:text-white'>
            <Titel tital='Reach out to us' desc='From steategyto execution, we craft digital solutions that move your business forword.' />

            <motion.form 
                    initial={{opacity:0, y:40}}
                    whileInView={{opacity:1, y:0}}
                    viewport={{once:true}}
                    transition={{duration:0.6, delay:0.4}}
            onSubmit={onSubmit} className='grid sm:grid-cols-2 gap-3 sm:gap-5 max-w-2xl w-full'>
                <div>
                    <p className='mb-2 text-sm font-medium'>Your Name</p>
                    <div className='flex pl-3 rounded-lg border border-gray-300 dark:border-gray-600'>
                        <img src={assets.person_icon} alt='' />
                        <input name="name" type='text' placeholder='Enter your name' className='w-full p-3 text-sm outline-none' required />

                    </div>
                </div>

                <div>
                    <p className='mb-2 text-sm font-medium'> Email id</p>
                    <div className='flex pl-3 rounded-lg border border-gray-300 dark:border-gray-600'>
                        <img src={assets.email_icon} alt='' />
                        <input name="email" type='text' placeholder='Enter your Email' className='w-full p-3 text-sm outline-none' required />

                    </div>
                </div>

                <div className='sm:col-span-2'>
                    <p className='mb-2 text-sm font-medium'>Message</p>
                    <textarea name="message" rows={8} placeholder='Enter your message' className='w-full p-3 text-sm outline-none rounded-lg border border-gray-300 dark:border-gray-600 ' required/>
                </div>

                <button type='submit' className='w-max flex gap-2 bg-primary text-white text-sm px-10 py-3 rounded-full cursor-pointer hover:scale-103 transition-all'>
                    Submit <img src={assets.arrow_icon} alt='' className='w-4'/>
                </button>
            </motion.form>
        </motion.div>
    )
}

export default Contect ;