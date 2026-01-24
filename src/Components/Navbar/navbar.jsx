import React from "react";
import './navbar.css'
import { Link } from "react-router-dom";
import pic1 from '../../assets/Images/pic1.JPG'
import pic2 from '../../assets/Images/pic2.JPG'
import pic7 from '../../assets/Images/pic7.JPG'
import { SlEnvolope } from "react-icons/sl";

const Navbar = () => {
    return (
        <>
            <nav className="navbar">
                <img src={pic1} alt="" />
                <ul className="navbar_list">
                    <li><Link to='/' className="anchor">Home</Link></li>
                    <li><Link to='/service' className="anchor">Services</Link></li>
                    <li><Link to='/aboutus' className="anchor">About Us</Link></li>
                    <li><Link to='/portfolio' className="anchor">Portfolio</Link></li>
                </ul>
                <button className="contact_btn">Contact Us</button>
            </nav>
            <div className="line"></div>
            <div className="homepage">
                <img src={pic2} alt="Pic2" className="pic2_img" />
                <div className="allcontent">
                    <h1 className="heading1">We are full Services</h1>
                    <h1 className="heading2">Digital Marketing Agency</h1>
                    <h2 className="heading3">Welcome to the Digital Impacts</h2>
                    <div className="line2"></div>
                    <p className="para1">
                        We partner with our clients with a team of professionals, we are able to provide <br />
                        the best on our side. We strive to be leaders in digital marketing services worldwide <br />
                        by revolutionizing the industry and setting new standards of professionalism and success.
                    </p>
                    <button className="message_btn">Message Us Now</button>
                </div>
            </div>
        </>
    )
}
export default Navbar