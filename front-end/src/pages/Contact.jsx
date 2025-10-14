import React from 'react';
import Title from '../component/Title';
import { assets } from '../assets/assets/frontend_assets/assets';
import Newsletterbox from '../component/Newsletterbox';

const Contact = () => {
    return (
        <div>
            <div className='text-center text-2xl pt-10 border-t'>
                <Title text1={'CONTACT'} text2={'US'}/>


            </div>
            <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28'>
                <img className='w-full md:max-w-[480px]' src={assets.contact_img} alt="" />
                <div className='flex flex-col justify-center items-start gap-6'>
                    <p className='font-semibold text-xl text-gray-600'>OUR STORE</p>
                    <p className='text-gray-500'>West Thirumangal, <br />Anna nagar, Chennai</p>

                    <p className='font-semibold text-xl text-gray-600'>CONTACT DETAILS</p>
                     <div className='flex items-center gap-2'>
                    <img className='w-7 h-7' src={assets.phone_call} alt="" />
                    <p className='text-gray-500'> +91 9600263997</p>
                    </div>
                     <div className='flex items-center gap-2'>
                    <img className='w-7 h-7' src={assets.gmail} alt="" />
                    <p className='text-gray-500'> stylon@gmail.com</p>
                    </div>
                    
                    <div className='flex items-center gap-2'>
                    <img className='w-7 h-7' src={assets.instagram} alt="" />
                    <p className='text-gray-500'> @Stylon_for_you</p>
                    </div>
                    <div className='flex items-center gap-2'>
                    <img className='w-7 h-7' src={assets.facebook} alt="" />
                    <p className='text-gray-500'>@Stylon_fb</p>
                    </div>
                    

                </div>

            </div>
            <Newsletterbox />
            
        </div>
    );
};

export default Contact;