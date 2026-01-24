import React from "react";
import './portfolio.css'
import { Link } from "react-router-dom";
import { FaAws } from "react-icons/fa";
import { FaReact } from "react-icons/fa";
import { FaWordpress } from "react-icons/fa";
import { CgMenuBoxed } from "react-icons/cg";
import pic3 from '../../assets/Images/pic3.JPG'
import pic4 from '../../assets/Images/pic4.JPG'
import pic5 from '../../assets/Images/pic5.JPG'
import pic6 from '../../assets/Images/pic6.JPG'


const Portfolio = () => {
    return (
        <>
            <h1 className="projects">Projects We've Delivered</h1>
            <div className="port_para">
                <p>Over the past 10 years, we have designed and built a wide range of high-quality products from scratch. Our team has finished various web and mobile apps <br />
                    related to various spheres including e-learning, healthcare, e-commerce, advertising, augmented reality, action sports, finance and sharing economy.
                </p>
            </div>
            <div class="project-section">
                <div class="project-info">
                    <span class="industry">INDUSTRY</span>
                    <h1 class="title">REVIVE</h1>
                    <p class="subtitle">Revive Beauty Salon & Institute</p>
                    <div class="services">
                        <div class="service">
                            <CgMenuBoxed />
                            <span>WEB DEVELOPMENT</span>
                        </div>
                        <div class="service">
                            <CgMenuBoxed />
                            <span>QUALITY ASSURANCE</span>
                        </div>
                    </div>
                    <div class="tech">
                        <FaReact />
                        <FaAws />
                    </div>
                </div>
                <div class="project-image">
                    <img src={pic3} alt="" />
                </div>
            </div>
            <div className="project-section">
                <div className="project-image">
                    <img src={pic4} alt="Project Preview" />
                </div>
                <div className="project-info">
                    <span className="industry">INDUSTRY</span>
                    <h1 className="title">Voeux</h1>
                    <p className="subtitle">Natural Skin Care</p>
                    <div className="services">
                        <div className="service">
                            <CgMenuBoxed />
                            <span>WEB DEVELOPMENT</span>
                        </div>
                        <div className="service">
                            <CgMenuBoxed />
                            <span>QUALITY ASSURANCE</span>
                        </div>
                    </div>
                    <div className="tech">
                        <FaWordpress />
                        <FaAws />
                    </div>
                </div>
            </div>
            <div class="project-section">
                <div class="project-info">
                    <span class="industry">INDUSTRY</span>
                    <h1 class="title">KINGZ</h1>
                    <p class="subtitle">E-Commerce Website</p>
                    <div class="services">
                        <div class="service">
                            <CgMenuBoxed />
                            <span>WEB DEVELOPMENT</span>
                        </div>
                        <div class="service">
                            <CgMenuBoxed />
                            <span>QUALITY ASSURANCE</span>
                        </div>
                    </div>
                    <div class="tech">
                        <FaWordpress />
                        <FaAws />
                    </div>
                </div>
                <div class="project-image">
                    <img src={pic5} alt="" />
                </div>
            </div>
            <div className="project-section">
                <div className="project-image">
                    <img src={pic6} alt="Project Preview" />
                </div>
                <div className="project-info">
                    <span className="industry">INDUSTRY</span>
                    <h1 className="title">Unifresh</h1>
                    <p className="subtitle">Fruit and Vegetable Retail Store</p>
                    <div className="services">
                        <div className="service">
                            <CgMenuBoxed />
                            <span>WEB DEVELOPMENT</span>
                        </div>
                        <div className="service">
                            <CgMenuBoxed />
                            <span>QUALITY ASSURANCE</span>
                        </div>
                    </div>
                    <div className="tech">
                        <FaReact />
                        <FaAws />
                    </div>
                </div>
            </div>
        </>
    )
}
export default Portfolio