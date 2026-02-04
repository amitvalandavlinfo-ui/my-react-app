import React from 'react'
import { footerStyles } from '../assets/Styles';
import { Cctv, ChevronRight, Clock, Facebook, Heart, icons, Instagram, Mail, MapPin, Phone, Twitter } from 'lucide-react';


const Footer = () => {
    return (
        <footer className={footerStyles.footer}>
            <div className={footerStyles.topBorder}></div>

            {/* Pattern overlay */}
            <div className={footerStyles.patternOverlay}>
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern
                            id="watchPattern"
                            x="0"
                            y="0"
                            width="100"
                            height="100"
                            patternUnits="userSpaceOnUse"
                        >
                            <circle
                                cx="50"
                                cy="50"
                                r="48"
                                stroke="currentColor"
                                strokeWidth="1"
                                fill="none"
                            />
                            <circle
                                cx="50"
                                cy="50"
                                r="40"
                                stroke="currentColor"
                                strokeWidth="1"
                                fill="none"
                            />
                            <circle
                                cx="50"
                                cy="50"
                                r="30"
                                stroke="currentColor"
                                strokeWidth="1"
                                fill="none"
                            />
                            <circle
                                cx="50"
                                cy="50"
                                r="20"
                                stroke="currentColor"
                                strokeWidth="1"
                                fill="none"
                            />
                            <circle
                                cx="50"
                                cy="50"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="1"
                                fill="none"
                            />
                        </pattern>
                    </defs>
                    <rect
                        x="0"
                        y="0"
                        width="100%"
                        height="100%"
                        fill="url(#watchPattern)"
                    />
                </svg>
            </div>

            <div className={footerStyles.mainContainer}>
                <div className={footerStyles.newsletterSection}>
                    <div className={footerStyles.newsletterContent}>
                        <h3 className={footerStyles.newsletterTitle}>
                            AINETI Camera Delivered
                        </h3>
                        <p className={footerStyles.newsletterText}>
                            Subscribe to our newsletter for exclusive offers, new Collection announcements
                        </p>

                        <div className={footerStyles.formContainer}>
                            <input type="email" placeholder='Enter Your Email' className={footerStyles.emailInput} />


                            <button className={footerStyles.subscribeButton}>
                                Subscribe
                            </button>
                        </div>
                    </div>

                </div>


                {/* main foot */}
                <div className={footerStyles.mainGrid}>
                    <div className={footerStyles.brandSection}>
                        <div className={footerStyles.brandContainer}>
                            <div className={footerStyles.brandIconContainer}>
                                <div className={footerStyles.brandIconPing}></div>
                                <Cctv className={footerStyles.brandIcon} />
                            </div>
                            <span className={footerStyles.brandName}>AINETI</span>
                        </div>
                        <p className={footerStyles.brandDescription}>
                            AINETI is a leading manufacturer of AI-based CCTV and traffic cameras, delivering smart surveillance solutions for secure, intelligent, and connected environments.
                        </p>

                        <div className={footerStyles.socialIconsContainer}>
                            {[Facebook, Instagram, Twitter].map((Icon, index) => (
                                <a href="#" key={index} className={footerStyles.socialIcon}>
                                    <Icon className={footerStyles.socialIconInner} />
                                </a>
                            ))}


                        </div>
                    </div>
                    {/* link  */}

                    <div>
                        <h3 className={footerStyles.sectionHeading}>
                            <ChevronRight className={footerStyles.sectionIcon} />
                            Explore
                        </h3>

                        <ul className={footerStyles.linksList}>
                            {[
                                { label: "Collections", href: "/camera" },
                                { label: "New Arrivals", href: "/camera" },
                                { label: "Best Sellers", href: "/camera" },
                                { label: "Limited Editions", href: "/camera" },
                                { label: "Our Story", href: "/camera" },
                            ].map((item) => (
                                <li key={item.label}>
                                    <a href={item.href} className={footerStyles.linkItem}>
                                        <ChevronRight className={footerStyles.linkIcon} />
                                        {item.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* customer service */}

                    <div>
                        <h3 className={footerStyles.sectionHeading}>
                            <ChevronRight className={footerStyles.sectionIcon} />
                            Support
                        </h3>
                        <ul className={footerStyles.linksList}>
                            {[
                                "Contact Us",
                                "Shipping & Returns",
                                "Product Care",
                                "Warranty",
                                "FAQ",
                            ].map((item) => (
                                <li key={item}>
                                    <a href="#" className={footerStyles.supportLink}>
                                        <ChevronRight className={footerStyles.linkIcon} />
                                        {item}
                                    </a>
                                </li>
                            ))}

                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className={footerStyles.sectionHeading}>
                            <ChevronRight className={footerStyles.sectionIcon} />
                            Connect
                        </h3>
                        <ul className={footerStyles.contactList}>
                            <li className={footerStyles.contactItem}>
                                <div className={footerStyles.contactIconContainer}>
                                    <MapPin className={footerStyles.contactIcon} />
                                </div>
                                <span className={footerStyles.contactText}>
                                    Vadodara, Gujarat, India
                                </span>
                            </li>
                            <li className={footerStyles.contactItem}>
                                <div className={footerStyles.contactIconContainer}>
                                    <Phone className={footerStyles.contactIcon} />
                                </div>
                                <span className={footerStyles.contactText}>
                                    +91 00000 00000
                                </span>
                            </li>
                            <li className={footerStyles.contactItem}>
                                <div className={footerStyles.contactIconContainer}>
                                    <Mail className={footerStyles.contactIcon} />
                                </div>
                                <span className={footerStyles.contactText}>
                                    info@avlinfo.in
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>
                {/* bootom  line */}
                <div className={footerStyles.bottomSection}>
                    <p className={footerStyles.copyright}>
                        &copy;2026 AINETI. Crafted with {" "}
                        <Heart className={footerStyles.heartIcon} /> In India
                    </p>

                    <div className='flex flex-wrap justify-center gap-2'>
                        <p className={footerStyles.designerLink}>
                            Designed by {" "}
                            <a href="https://amitvaland.avlinfo.in/" target='_blank' className={footerStyles.linkHover}>
                                Amit Valand <span style={{ color: 'red' }}>&hearts;</span> </a>
                        </p>

                    </div>
                </div>
            </div>
            <style>
                {footerStyles.mediaQueries}
            </style>
        </footer>
    )
}

export default Footer
