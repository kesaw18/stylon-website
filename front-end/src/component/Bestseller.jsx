import React, { useContext, useEffect, useState } from 'react';
import { Shopcontext } from '../context/Shopcontext';
import Title from './Title';
import Productitems from './Productitems';

const Bestseller = () => {

    const {products} =useContext(Shopcontext);
    const [Bestseller,setBestseller] = useState([]);

    useEffect(()=>
    {
        const Bestproduct= products.filter((item)=>(item.bestseller));
        console.log("Bestproduct",Bestproduct)
        setBestseller(Bestproduct.slice(0,5))
    },[])
    return (
        <div className='my-10'>
            <div className='text-center text-3xl py-8'>
                <Title text1={'BEST'} text2={'SELLERS'}/>
                <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>Discover our most loved styles, hand - picked by happy customers everywhere. Shop the best sellers that set Trends and redefine fashion every day</p>
               </div>
                <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
                    {
                        Bestseller.map((item,index)=>(
                         <Productitems key={index} id={item._id} name={item.name} image={item.image} price={item.price}/>
                        ))
                    }
                </div>
        </div>
    );
};

export default Bestseller;