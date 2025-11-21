
// import hero from "../images/hero.jpeg"

import { useEffect } from 'react';
import { FaLocationArrow } from "react-icons/fa";
import { Link ,Outlet } from "react-router-dom";
import img1 from "../images/partner/download.jpg"
import img2 from "../images/partner/download_1.jpg"
import img3 from "../images/partner/download_2.jpg"
import img4 from "../images/partner/download_3.jpg"
import img5 from "../images/partner/download_4.jpg"
import img6 from "../images/4/img.jpeg"
import { SiNike } from "react-icons/si";
import { MdOutlineKeyboardDoubleArrowDown } from "react-icons/md";
import a1 from "../images/6/a1.png"
import a2 from "../images/6/a2.png"
import a3 from "../images/6/a3.png"
import a4 from "../images/6/a4.png"
import a5 from "../images/6/a5.png"
import a6 from "../images/6/a6.png"
import ContactForm from "../Pages_1/Contact";
import LocalVideo from "../Pages_1/Video";
import { MdOutlineMail } from "react-icons/md";
import { useState } from 'react';
// import a1 from "../images/6/d1.png"
// import Carousel from 'react-bootstrap/Carousel';
// import out from '../images/outsystems.jpeg';
const Home = ()=>{

  const [darkMode, setDarkMode] = useState(false);

useEffect(() => {
  document.body.className = darkMode ? 'dark' : 'light';
}, [darkMode]);


  


  useEffect(() => {
    const elements = document.querySelectorAll('.scroll-animate');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            entry.target.classList.add('a')
            entry.target.classList.add('b')
          } else {
            entry.target.classList.remove('active');
            entry.target.classList.remove('a');
            entry.target.classList.remove('b');

          }
        });
      },
      {
        threshold: 0.3, // adjust visibility threshold
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);
    return(
        <>
        
        <div className="hero-section scroll-animate slide-left">

        <div className="hero">
            <div className="hero-content">
               <h1 className='edit'>Execution-led. <br/>
                   AI-Powered. <br/>
                   Impact-obsessed
            </h1>
              <p className='edit'>From capital loan system to intelligent contracts <br/>
                 VisionForge Delivers deeply contectual <br/>
                 enterpise solutions - without the baggage.

             </p>
              <div className="btns edit slide-right scroll-animate">
                <button className="btn1 one"> <a href="#">See Our Platforms </a></button>
                <button className="btn1"> <a href="#">Book a CXD Brialfing</a></button>
              </div>
            </div>
            <div>

            </div>
        </div>

        </div>

        <div className="partner">
          <div className="p">
             <h1>Our Innovation Partners & Customers</h1>
          </div>
          <div className="image">
              <img src={img1} className="img"  />
              <img src={img2}  className="img" />
              <img src={img3} className="img"  />
              <img src={img4} className="img" />
              <img src={img5} className="img"  />
             
          </div>
        </div>

        <div className="below-partner scroll-animate fade-up" style={{display:"flex",flexDirection:"column",alignItems:"center"}}>
              <h1>We're   <span>Low Code No Code Experts </span> with a Design Twist</h1>
              <Link to="www.vizionforge.com"><img src={img6} alt="" style={{height:"70px",width:"280px",marginTop:"30px"}} /></Link>
        </div>

       
  {/* 

  
  
  */}
        <div className="testimonials scroll-animate zoom-in">
            <h1>Got a challenge?</h1>
            <h1 id="h">Let VizionForge solve for it</h1>
            <button ><Link className="a">Schedule a Discussion</Link></button>
        </div>

        <div className="case">
           <h1 style={{marginBottom:"30px"}}>Case Studies</h1>
            <p>Low Code No Code <br /> solution to the Customers</p>

            <div className="img">

              <Link><img src={a1} alt="" className="a scroll-animate" /></Link>
              <Link><img src={a2} alt=""  className='a scroll-animate'/></Link>
              <Link> <img src={a3} alt="" className='a scroll-animate' /></Link> 
             <Link><img src={a4} alt="" className='b scroll-animate' /></Link> 
              <Link><img src={a5} alt="" className='b scroll-animate' /></Link> 
              <Link><img src={a6} alt="" className='b scroll-animate' /></Link> 
              {/* <img src={a1} alt="" /> */}
            </div>


        </div>

        <div className="verify scroll-animate fade-up">
          <div className="verify-1">
            <div className="content">
              <div className="icon" >
                {/* <FaLongArrowAltDown className="i"/> */}
                </div>
               
                

                <p>Some Key Features</p>
                <ul>
                  <li><SiNike className="q edit"/> From continual project updates to successful implementation, we help keep your <br /> team on track to get the job done.  </li>
                  <li><SiNike className="q edit"/> Our team is responsive, transparent, and builds trust from the start—so there are never any surprises.</li>

                  <li><SiNike className="q edit"/> With offices coast to coast and abroad, we act as an extension of your team no matter where you are.</li>
                </ul>
             

            </div>
            <div className="video">
            <LocalVideo />
            </div>
           

          </div>
        </div>

        <div className="forms scroll-animate zoom-in">
               
            
              <div className="form-text">
              <MdOutlineKeyboardDoubleArrowDown style={{color:"white", textAlign:"left",marginTop:"30px",fontSize:"70px"}}/>
                <h1>Get in Touch</h1>
                <p>We’d love to hear from you! Whether you have a question about our services, need a demo, or want to discuss how we can help your business transform digitally, our team is ready to assist you.</p>
                <div className="out">

                <div className="email">
                <MdOutlineMail style={{color:"white",fontSize:"70px"}}/>
                <p>Drop us a line at <br />
                info@vizionforge.com</p>
                </div>

                <div className="email">
                <FaLocationArrow style={{color:"white",fontSize:"70px"}}/>
                {/* <h1>Our Location</h1> */}
                 <p>WeWork , 78/9, Vaishnavi <br /> Signature, Outer  Ring Rd, <br />Bellandur, Bengaluru, <br /> Karnataka 560103</p>
                </div>


                </div>
              </div>
        

               <ContactForm/>
 

        </div>
        


        </>
    )
}

export default Home;