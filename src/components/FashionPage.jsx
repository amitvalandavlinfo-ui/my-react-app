import React, { useEffect, useState } from 'react';
import { watchOfferBannerStyles } from '../assets/Styles';
import F1 from '../assets/F1.jpg';
import { Heart, Shield, Truck, WholeWord } from 'lucide-react';


const FashionPage = () => {


    const [timeLeft, setTimeLeft] = useState({
        Days: 90,
        Hours: 12,
        Minutes: 45,
        Seconds: 18,
    });

    useEffect(() => {
        // Convert current state to total seconds helper
        const toTotalSeconds = (t) =>
            t.Days * 86400 + t.Hours * 3600 + t.Minutes * 60 + t.Seconds;

        // Create interval
        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                const total = toTotalSeconds(prev);

                // If already zero, clear and return zeros
                if (total <= 0) {
                    clearInterval(timer);
                    return { Days: 0, Hours: 0, Minutes: 0, Seconds: 0 };
                }

                const nextTotal = total - 1;

                const Days = Math.floor(nextTotal / 86400);
                const Hours = Math.floor((nextTotal % 86400) / 3600);
                const Minutes = Math.floor((nextTotal % 3600) / 60);
                const Seconds = Math.floor(nextTotal % 60);

                return { Days, Hours, Minutes, Seconds };
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    return (
        <div className={watchOfferBannerStyles.container}>
            <div className={watchOfferBannerStyles.maxWidthContainer}>
                <div className={watchOfferBannerStyles.banner}>
                    <div className={watchOfferBannerStyles.contentSection}>
                        <div className={watchOfferBannerStyles.decorativeLarge}></div>
                        <div className={watchOfferBannerStyles.decorativeSmall}></div>

                        <div className={watchOfferBannerStyles.offerTag} style={watchOfferBannerStyles.playfairFont}>
                            LimitedTime Offer
                        </div>

                        <h1 className={watchOfferBannerStyles.heading} style={watchOfferBannerStyles.playfairFont}>
                            Premium{" "}
                            <span className={watchOfferBannerStyles.headingAccent}>
                                Luxury Cameras
                            </span>{" "}
                        </h1>
                        <p className={watchOfferBannerStyles.description}>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quod fuga quas quia porro nesciunt earum at cupiditate voluptatibus hic, explicabo laborum mollitia! Ipsa, numquam quidem.
                        </p>

                        <div className={watchOfferBannerStyles.countdownGrid}>
                            {Object.entries(timeLeft).map(([unit, value]) => (
                                <div key={unit} className={watchOfferBannerStyles.countdownItem}>
                                    <div className={watchOfferBannerStyles.countdownValue}>
                                        {String(value).padStart(2, '0')}
                                    </div>

                                    <div className={watchOfferBannerStyles.countdownLabel}>
                                        {unit}
                                    </div>
                                </div>
                            ))}
                        </div>
                        {/* Feture */}

                        <div className={watchOfferBannerStyles.featuresContainer}>
                            <div className={watchOfferBannerStyles.featureItem}>
                                <Truck size={18} className={watchOfferBannerStyles.featureIcon} />
                                <span className={watchOfferBannerStyles.featureText}>
                                    Free Shippinng
                                </span>
                            </div>

                            <div className={watchOfferBannerStyles.featureItem}>
                                <Shield size={18} className={watchOfferBannerStyles.featureIcon} />
                                <span className={watchOfferBannerStyles.featureText}>
                                    2-Year Warrenty
                                </span>
                            </div>

                            <div className={watchOfferBannerStyles.featureItem}>
                                <Heart size={18} className={watchOfferBannerStyles.featureIcon} />
                                <span className={watchOfferBannerStyles.featureText}>
                                    30 Days  Returns
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* img */}

                    <div className={watchOfferBannerStyles.imageSection}>
                        <div className={watchOfferBannerStyles.imageOverlay} />
                        <img src={F1} alt="img" className={watchOfferBannerStyles.image} />
                        <div className={watchOfferBannerStyles.priceTag}>
                            <div className={watchOfferBannerStyles.oldPrice}>
                                ₹2500.99
                            </div>
                            <div className={watchOfferBannerStyles.newPrice}>
                                ₹1899.99.
                            </div>
                            <div className={watchOfferBannerStyles.discount}>
                                Save 30%
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

}

export default FashionPage
