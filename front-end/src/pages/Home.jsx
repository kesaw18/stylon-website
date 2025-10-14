import React from 'react';
import Hero from '../component/Hero'
import Latestcollection from '../component/Latestcollection';
import Bestseller from '../component/Bestseller';
import Ourpolicy from '../component/Ourpolicy';
import Newsletterbox from '../component/Newsletterbox';

const Home = () => {
    return (
        <div>
            <Hero />
            <Latestcollection />
            <Bestseller />
            <Ourpolicy />
            <Newsletterbox />
            
            
        </div>
    );
};

export default Home;