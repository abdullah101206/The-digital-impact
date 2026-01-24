import React from "react";
import './home.css'
import { Link } from "react-router-dom";
import { FaGears } from "react-icons/fa6";
import { IoMdRocket } from "react-icons/io";
import { FaInbox } from "react-icons/fa6";
import { MdContentPaste } from "react-icons/md";
import { FaLeaf } from "react-icons/fa";
import { MdRealEstateAgent } from "react-icons/md";
import { MdOutlineCastForEducation } from "react-icons/md";
import { FaLaptop } from "react-icons/fa";
import { LiaPeopleCarrySolid } from "react-icons/lia";
import { RiHealthBookLine } from "react-icons/ri";
import { GrTechnology } from "react-icons/gr";
import { FaAws } from "react-icons/fa";
import { FaReact } from "react-icons/fa";
import { FaWordpress } from "react-icons/fa";
import { CgMenuBoxed } from "react-icons/cg";
import pic3 from '../../assets/Images/pic3.JPG'
import pic4 from '../../assets/Images/pic4.JPG'
import pic5 from '../../assets/Images/pic5.JPG'
import pic6 from '../../assets/Images/pic6.JPG'
import pic7 from '../../assets/Images/pic7.JPG'
import { SlEnvolope } from "react-icons/sl";

const Home = () => {
    return (
        <>
            <div className="service_heading1"><h1>We <span className="provide">Provide</span> The Best</h1></div>
            <div className="service_heading2"><h1>Services With <span className="our">Our</span></h1></div>
            <div className="service_heading3"><h1 className="developers">Developers</h1></div>
            <div className="allcards">
                <div className="card">
                    <h3>Digital Marketing</h3>
                    <span className="icons"> <FaGears /></span>
                    <p>
                        The <span>Digital Impacts</span> have compiled a list of the best
                        digital marketing companies in the world.
                    </p>
                </div>
                <div className="card">
                    <h3>Web Development</h3>
                    <span className="icons"> <IoMdRocket /></span>
                    <p>
                        Web design services comprise the process of user interface <span>(UI)</span> and user experience <span>(UX)</span> design of any web-based solution.
                    </p>
                </div>
                <div className="card">
                    <h3>Graphic Designing</h3>
                    <span className="icons"> <FaInbox /></span>
                    <p>
                        Create visual concepts to communicate ideas that inspire and captivate consumers, creative thinking, an aptitude towards art and design
                    </p>
                </div>
            </div>
            <div className="allcards">
                <div className="card">
                    <h3>Content Writter</h3>
                    <span className="icons"> <MdContentPaste /></span>
                    <p>
                        That <span>content</span> can include blog posts, video or podcast scripts, ebooks or whitepapers, press releases, product category descriptions, landing page or social media
                    </p>
                </div>
                <div className="card">
                    <h3>SEO</h3>
                    <span className="icons"> <FaLeaf /></span>
                    <p>
                        Help search engines find, crawl, and index your content efficiently. The website can become easily findable, more relevant and popular towards user search querie.
                    </p>
                </div>
            </div>
            <div className="industries_div"><h1 className="industries">Industries We</h1></div>
            <div className="work_div"><h1 className="work">Work With</h1></div>
            <div className="para_div">
                <p>
                    We work as a technology partner for various industries <br />
                    Our expertise can be applied to the specific demands
                    <p className="para_div">
                        and nuances in your industry
                    </p>
                </p>
            </div>
            <div className="change_bg">
                <div className="icons">
                    <MdRealEstateAgent className="icon" />
                    <MdOutlineCastForEducation className="icon" />
                    <FaLaptop className="icon" />
                </div>
                <div className="list1">
                    <p>REAL ESTATE</p>
                    <p>EDUCATION</p>
                    <p>COMMERCE</p>
                </div >
                <div className="icons">
                    <LiaPeopleCarrySolid className="icon" />
                    <RiHealthBookLine className="icon" />
                    <GrTechnology className="icon" />
                </div >
                <div className="list1">
                    <p>HOSPITALITY</p>
                    <p>HEALTHCARE</p>
                    <p>FINTECH</p>
                </div >
            </div>
            <h1 className="everything">EVERYTHING YOU NEED TO KNOW ABOUT</h1>
            <div className="center">
                <h1 className="impact">THE DIGITAL IMPACTS</h1>
            </div>
            <div className="center">
                <p>
                    The <span className="impact_bg">Digital Impacts</span> create a perfect company for its customers.<span className="impact_bg"> Digital Impacts</span> offers the best services to ensure your business thrives <br />
                    online. Because we partner with our clients with a team of professionals, we can to provide the best on our side. We strive to be leaders <br />
                    in digital marketing services worldwide by revolutionizing the industry and setting new standards of professionalism and success.
                </p>
            </div >
            <div className="center">
                <h1 className="impact">OUR VISION</h1>
            </div >
            <div className="center">
                <p>
                    We strive to be leaders in digital marketing services across the world by revolutionizing the industry and setting new standards of <br />
                    professionalism and success. Our vision is to become a top agency offering online marketing strategies, digital sales solutions, and internet <br />brand management in the international business sphere.
                </p>
            </div >
            <div className="center">

                <h1 className="impact">OUR MISSION</h1>
            </div >
            <div className="center">
                <p>
                    Our mission is to partner with customers for their success as we create diverse client base including companies and individuals functioning in <br />
                    many different fields and economies. We will be best in providing consistently successful, unique, and forward-thinking digital marketing <br />
                    solutions that take into account the individual requirements and unique demands of each client.
                </p>
            </div >
            <div className="for_center">
                <div className="box1">
                    <div className="for_centre"><h1>10000+</h1></div>
                    <div className="for_centre"><h1>Domain Names Registered</h1></div>
                </div>
                <div className="box2">
                    <div className="for_centre"><h1>90000+</h1></div>
                    <div className="for_centre"><h1>Websites Hosted</h1></div>
                </div>
                <div className="box3">
                    <div className="for_centre2"><h1>45000+</h1></div>
                    <div className="for_centre2"><h1>Customers</h1></div>
                </div>
            </div>
            <h1>Projects We've Deliverd</h1>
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
            <div className="submitting"><h1>Feel Free To <span className="contact_span">Contact</span> Us By Submitting</h1></div>
            <div className="submitting"><h1 className="bg_support">Form Or Contact Live Support</h1></div>
            <div className="contact-wrapper">
                <div className="left">
                    <img src={pic7} alt="map" className="map-img" />
                    <div className="contact-info">
                        <div>
                            +447424997026 <br />
                            +447900190002
                        </div>
                        <div>
                            <SlEnvolope /> info@thedigitalimpacts.com
                        </div>
                    </div>
                </div>
                <div className="right">
                    <form>
                        <label>Name</label>
                        <input type="text" placeholder="your name" />
                        <label>Surname</label>
                        <input type="text" placeholder="your surname" />
                        <label>Email</label>
                        <input type="email" placeholder="your email address" />
                        <label>Contact Number</label>
                        <input type="text" placeholder="123-45-678" />
                        <button type="submit">Submit</button>
                    </form>
                </div>
            </div>
            <div className="work_dev"><h1>Let's Work Together</h1></div>
            <div className="end_para">
                <p>Driving your business forward with strong marketing strategies <br />
                    <div className="end_para">Get a free consultation to make this happen!</div>
                </p>
            </div >
            <div className="Connect_btn2"><button className="Connect_btn">Connect</button></div>
        </>
    )
}
export default Home