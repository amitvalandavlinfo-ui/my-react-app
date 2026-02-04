import React from 'react'
import BannerHome from '../components/BannerHome'
import CategoriesHome from '../components/categoriesHome'
import ComingSoonCameraPage from '../components/ComingSoonCameraPage'
import FashionPage from '../components/FashionPage'
import TestimonialsPage from '../components/TestimonialsPage'
import Footer from '../components/Footer'

const Home = () => {
    return (
        <div>
            <BannerHome />
            <CategoriesHome />
            <ComingSoonCameraPage />
            <FashionPage />
            <TestimonialsPage />
            <Footer />
        </div>
    )
}

export default Home
