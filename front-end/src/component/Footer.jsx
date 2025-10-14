import React from 'react';
import { assets } from '../assets/assets/frontend_assets/assets';

const Footer = () => {
    return (
        <div>
            <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm px-3'>

            <div>
                <img src={assets.stylon} className='mb-5 w-32' alt="" />
                <p className='w-full md:w-2/3 text-gray-600'>
                    "Thank you for choosing us as your fashion destination. Our mission is to bring you stykish. comfortable, and high-quality clothing that fits every moment of your life. Stay connected with us for the latest trends, special offers, and timeless collections"
                </p>

            </div>
            <div>
                <p className='text-xl font-medium mb-5'>COMPANY</p>
                <ul className='flex flex-col gap-1 text-gray-600'>
                    <li>Home</li>
                    <li>About us</li>
                    <li>Delivery</li>
                    <li>Privacy Policy</li>

                </ul>
            </div>
            <div>
                <p className='text-xl font-medium mb-3'>GET IN TOUCH</p>
                <ul className='flex flex-col gap-1 text-gray-600'>

                        <li>+91 9600263997</li>
                        <li>styleon@gmail.com</li>
                </ul>
            </div>
            </div>
            <div>
                <hr />
                <p className='py-5 text-sm text-center'>Copyright 2025@ forever.com - All Right reserved. </p>
            </div>
            
        </div>
    );
};

export default Footer;