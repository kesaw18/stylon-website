import React,{useEffect} from 'react';
import Title from '../component/Title';
import { assets } from '../assets/assets/frontend_assets/assets';
import Newsletterbox from '../component/Newsletterbox';
import Axios from 'axios';


const About = () => {

    return (
        <div>
            <div className='text-2xl text-center border-t pt-8'>
                <Title  text1={'ABOUT'} text2={'US'}/>

            </div>
            <div className='my-10 flex flex-col md:flex-row gap-16'>
                <img className='w-full md:max-w-[450px]' src={assets.about_img} alt="" />
                <div className='flex flex-col justify-center gap-6 w-w2/4 text-gray-600'>
                <p >At [StyleOn], we believe fashion should be fun, effortless, and an expression of who you are. Our collections are carefully curated to bring you the latest trends with a perfect balance of comfort and style. Whether you’re dressing up for a night out or keeping it casual, we’ve got something that fits your vibe.</p>
                <p>Fashion is all about confidence, and at [StyleOn], we make sure you’re always ready to shine. Our collections are designed for those who love experimenting with styles, colors, and trends. From everyday essentials to statement outfits, we’ve got your wardrobe covered.  </p>
                <b>Our Mission</b>
                <p>Our mission is simple: to bring fashion closer to everyone. We aim to make stylish, high-quality clothing accessible, affordable, and effortless so that you can look and feel your best every day.</p>

                </div>

            </div>
            <div className='text-xl py-4'>
                <Title text1={'WHY'} text2={'CHOOSE US'}/>

            </div>
            <div className='flex flex-col md:flex-row text-sm mb-20'>
                <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
                    <b>QUALITY ASSURANCE :</b>
                    <p className='text-gray-600'>Every product goes through a careful selection process to ensure premium fabrics, perfect stitching, and long-lasting wear. We believe clothing should not only look good but also feel good—giving you confidence with every outfit.</p>

                </div>
                  <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
                    <b>CONVENIENCE :</b>
                    <p className='text-gray-600'>Shopping with us is designed to be simple, fast, and stress-free. From easy navigation on our website to secure checkout and quick delivery, we make fashion accessible at your fingertips. With just a few clicks, your favorite styles are on their way to your doorstep</p>

                </div>
                  <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
                    <b>EXCEPTIONAL CUSTOMER SERVICE </b>
                    <p className='text-gray-600'>Our customers are at the heart of everything we do. Our friendly and dedicated support team is always ready to assist you—whether it’s about sizing, orders, or styling tips. We’re here to make sure your shopping experience is smooth, enjoyable, and worry-free.</p>

                </div>

            </div>

            <Newsletterbox />
            
        </div>
    );
};

export default About;