import React, { useContext, useEffect, useState } from 'react';
import { Shopcontext } from '../context/Shopcontext';
import Title  from './Title';
import Productitems from './Productitems';

const Latestcollection = () => {

    const {products} = useContext(Shopcontext)
    const [Latestproducts,setLatestproducts] =useState([]);

    useEffect(()=>
    {
            setLatestproducts(products.slice(0,12));
    },[])

    
    
    return (
        <div className='my-10'>
            <div className='text-center py-8 text-3xl'>
                <Title text1={'LATEST'} text2={'COLLECTION'}/>
                <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600 font-normal'> "Discover our latest collection crafted with Style, Comfort, and Elegence in every piece. Refresh your Wardrobe with timeless trends madee just for you. "</p>

            </div>
            <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4 gap-y-6'>
                {
                    Latestproducts.map((item,index)=>(
                        <Productitems key={index} id={item._id} image={item.image} name={item.name} price={item.price} />
                    ))
                }

            </div>
        </div>
    );
};

export default Latestcollection;