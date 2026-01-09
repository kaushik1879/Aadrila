import React from 'react'
import Hero from '../components/Hero'
import Industries from '../components/Industries'
import OurProducts from '../components/OurProducts'
import OurProducts2 from '../components/OurProducts2'
import OurProducts3 from '../components/OurProducts3'
import Blogs from '../components/Blog'
import ContactUs from '../components/ContactUs'

const Home = () => {
    return (
        <div className="relative">
            <Hero />
            <Industries />
            <OurProducts />
            <OurProducts2 />
            <OurProducts3 />
            <Blogs />
            <ContactUs />
        </div>
    )
}

export default Home