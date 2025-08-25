import React from 'react';
import Hero from '../component/Hero'
import Latestcollection from '../component/Latestcollection';
import Bestseller from '../component/Bestseller';

const Home = () => {
    return (
        <div>
            <Hero />
            <Latestcollection />
            <Bestseller />
            
            
        </div>
    );
};

export default Home;