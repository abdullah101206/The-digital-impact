import React from "react";
import './service.css'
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

const Service = () => {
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
        </>
    )
}
export default Service