import React from "react";
import './footer.css'
import { Link } from "react-router-dom";
import usa from '../../assets/Images/usa.JPG'
import uk from '../../assets/Images/uk.JPG'
import canada from '../../assets/Images/canada.JPG'
import { CiFacebook } from "react-icons/ci";
import { CiInstagram } from "react-icons/ci";
import { CiLinkedin } from "react-icons/ci";
import { CiTwitter } from "react-icons/ci";

const Footer = () => {
    return (
        <>
            <footer className="footer">
                <div className="footer-top">
                    <div className="footer-col">
                        <h4>COMPANY</h4>
                        <ul>
                            <li>About Us</li>
                            <li>Why Choose Us</li>
                            <li>Team</li>
                            <li>Pricing & Plans</li>
                            <li>Contacts</li>
                            <li>Investors</li>
                        </ul>
                    </div>
                    <div className="footer-col">
                        <h4>SERVICES</h4>
                        <ul>
                            <li>Web Design & Development</li>
                            <li>Why Choose Us</li>
                            <li>Specialized SEO Services</li>
                            <li>Specialized Social Services</li>
                            <li>Specialized Graphics Services</li>
                            <li>Investors</li>
                        </ul>
                    </div>
                    <div className="footer-col">
                        <h4>RESOURCES</h4>
                        <ul>
                            <li>Portfolio</li>
                            <li>Terms of Services</li>
                            <li>Help & FAQ</li>
                            <li>Contact Us</li>
                            <li>Site map</li>
                        </ul>
                        <button className="follow-btn">Follow Us</button>
                        <div className="social-icons">
                            <CiFacebook />
                            <CiInstagram />
                            <CiLinkedin />
                            <CiTwitter />
                        </div>
                    </div>
                </div>
                <div className="footer-locations">
                    <div className="location">
                        <img src={usa} alt="USA" />
                        <h5>USA :</h5>
                        <p>1st Avenue, SW, Hickory,NC, USA</p>
                        <p>Email: info@thedigitalimpacts.com</p>
                    </div>
                    <div className="location">
                        <img src={uk} alt="UK" />
                        <h5>UK :</h5>
                        <p>Oldham Greater Manchester, United Kingdom</p>
                        <p>Email: info@thedigitalimpacts.com</p>
                    </div>
                    <div className="location">
                        <img src={canada} alt="Canada" />
                        <h5>CANADA :</h5>
                        <p>92 Avenue, Surrey, BC, Canada</p>
                        <p>Email: info@thedigitalimpacts.com</p>
                    </div>
                </div>
                <div className="footer-bottom">
                    Copyright © 2022 The Digital Impacts. All rights reserved
                </div>
            </footer>
        </>
    )
}
export default Footer