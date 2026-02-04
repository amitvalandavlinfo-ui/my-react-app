import React, { useEffect } from 'react'
import { bannerHomeStyles, navbarStyles } from '../assets/Styles';
import Navbar from './Navbar';
import video from '../assets/bannervideo.mp4';
import { useRef } from 'react';
import BL1 from '../assets/BL1.png';
import BM1 from '../assets/BM1.png';
import BR1 from '../assets/BR1.png';


const BannerHome = () => {
    const videoRef = useRef(null);

    useEffect(() => {
        const reducMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (reducMotion && videoRef.current) {
            videoRef.current.pause();
            videoRef.current.removeAttribute('autoplay');
        }
    }, []);


    return (
        <div className={bannerHomeStyles.container}>
            <div className={bannerHomeStyles.navbarWrapper}>
                <Navbar />
            </div>

            {/* Banner Video*/}
            <div className={bannerHomeStyles.videoContainer}>\
                <video ref={videoRef} className={bannerHomeStyles.video} autoPlay muted loop playsInline preload='metadata' poster='/fallback.jpg' role='presentation'>

                    <source src={video} type='video/mp4' />

                </video>

            </div>



            {/* content*/}

            <div className={bannerHomeStyles.contentContainer}>
                <div className={bannerHomeStyles.h1Container}>
                    <h1
                        style={bannerHomeStyles.playfairFont}
                        className={bannerHomeStyles.h1Text}
                    >
                        <span className={bannerHomeStyles.h1SpanGray}> Connect to </span>
                        <span className={bannerHomeStyles.h1SpanYellow}>
                            What Matters Most
                        </span>
                    </h1>
                    <p className={bannerHomeStyles.subtext}>
                        Smarter, faster, and future-ready.
                        A new era of security is here!
                    </p>
                </div >

                {/* card */}

                <div className={bannerHomeStyles.cardsContainer}>
                    <div className={bannerHomeStyles.grid}>
                        <div className={`${bannerHomeStyles.cardWrapper} ${bannerHomeStyles.leftCardTransform}`}>
                            <div className={`${bannerHomeStyles.cardBase} ${bannerHomeStyles.cardPadding}`}>
                                <img src={BL1} alt="left logo" className={`${bannerHomeStyles.cardImage} ${bannerHomeStyles.leftCardImage}`} loading='lazy' />
                            </div>
                            <p className={`${bannerHomeStyles.cardLabel} ${bannerHomeStyles.cardLabelGray}`}>
                                Smart, fast, and future-ready with Smart AI intelligence. Works with the latest Lorex security cameras and systems.
                            </p>
                        </div>


                        <div className={`${bannerHomeStyles.cardWrapper} ${bannerHomeStyles.middleCardTransform}`}>
                            <div className={`${bannerHomeStyles.cardMiddle} ${bannerHomeStyles.cardPadding}`}>
                                <img src={BM1} alt="middel logo" className={`${bannerHomeStyles.cardImage} ${bannerHomeStyles.middleCardImage}`} loading='lazy' />
                            </div>
                            <p className={`${bannerHomeStyles.cardLabel} ${bannerHomeStyles.cardLabelYellow}`}>
                                Smart, fast, and future-ready with Smart AI intelligence. Works with the latest Lorex security cameras and systems.
                            </p>
                        </div>



                        <div className={`${bannerHomeStyles.cardWrapper} ${bannerHomeStyles.rightCardTransform}`}>
                            <div className={`${bannerHomeStyles.cardBase} ${bannerHomeStyles.cardPadding}`}>
                                <img src={BR1} alt="right logo" className={`${bannerHomeStyles.cardImage} ${bannerHomeStyles.rightCardImage}`} loading='lazy' />
                            </div>
                            <p className={`${bannerHomeStyles.cardLabel} ${bannerHomeStyles.cardLabelGray}`}>
                                Smart, fast, and future-ready with Smart AI intelligence. Works with the latest Lorex security cameras and systems.
                            </p>
                        </div>
                    </div>
                </div>
            </div >

        </div >
    )
}

export default BannerHome
