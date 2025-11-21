import { FaShield } from "react-icons/fa6";
import { IoBarChartSharp } from "react-icons/io5";
import { IoMdContact } from "react-icons/io";
import { IoChatbox } from "react-icons/io5";
import expert from "../images/expert/expert.jpeg"
import { useEffect } from "react";
import { FaLinkedin } from "react-icons/fa6";
import { Link } from "react-router-dom";
const About = ()=>{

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

<div className="testimonials scroll-animate zoom-in dark-1" style={{marginTop:"100px",padding:"60px"}}>
            <h1 style={{color:"#603594"}}>Got a challenge?</h1>
            <p className="p" style={{color:"white",fontSize:"22px",marginTop:"20px"}}>
            In a world where digital transformation drives business success, VizionForge emerged in 2022 as a true catalyst for change. Founded by a group of industry experts who had witnessed the frustrations of client leadership struggling to keep up with the ever-evolving landscape of technology, VizionForge set out with a single, powerful vision – to forge client ideas into reality with speed and efficiency. This vision gave birth to our name: Vizion Forge.
            </p>
            
        </div>

        <div className="expertise">
            <div className="expert">
                <h1 style={{marginBottom:"40px"}}>Our Expertise</h1>
                <img src={expert} alt="img" className="scroll-animate a"/>
                
            </div>
        </div>
         <div className="extra" style={{marginTop:"110px"}}>
        <div className="heading">
            <h1>Every enterprise transformation fails not <br/>
            at vision<span>-</span>but at execution. Vizion <br/>
            Forge is the fix.</h1>
        </div>
        <div className="extra-cont scroll-animate fade-up">
            <div className="extra-contennt">
                <div className="content">
                    <h1>MBO <br/>Platform</h1>

                    <p>Vehicol Dispatch <br/> & Reconillation</p>
                </div>
                <div className="icon">
                <FaShield/>
                </div>

            </div>
            <div className="extra-contennt">
                <div className="content">
                    <h1>Insurance <br/>Modernlization</h1>

                    <p>Telemedicias + Real- <br/> time Underweitting</p>
                </div>
                <div className="icon">
                    <IoBarChartSharp/>
                </div>

            </div>
            <div className="extra-contennt">
                <div className="content">
                    <h1>Intelligent<br/>Contracts</h1>

                    <p>Auto Identifier Risk <br/> Intent & Renewals</p>
                </div>
                <div className="icon">
                    <IoMdContact/>
                </div>

            </div>
            <div class="extra-contennt">
                <div class="content">
                    <h1>BPM <br/>Modernlization</h1>

                    <p>From Ousystem to<br/> Agentic Teams</p>
                </div>
                <div class="icon">
                   <IoChatbox/>
                </div>

            </div>
        </div>
         
    </div>

    <div className="founders">
    <h1>Our Founders</h1>
        <div className="found">
          
            <div className="cont scroll-animate slide-left">
                <div className="img a">
                   <div className="icon">
                      <Link to="https://www.linkedin.com/in/arunesh-sharan-999291/"> <FaLinkedin className="l" /></Link>
                   </div>
                </div>
                <h1>ARUNESH SHARAN</h1>
                <p>Co-Founder & CEO</p>
            </div>
            <div className="cont scroll-animate fade-up">
                <div className="img b">
                <div className="icon">
                      <Link to="https://www.linkedin.com/in/asit231207/"> <FaLinkedin className="l" /></Link>
                   </div>
                    

                </div>
                <h1>ASIT SINHA</h1>
                <p>Co-Founder</p>
            </div>
            <div className="cont scroll-animate zoom-in">
                <div className="img c">
                <div className="icon">
                      <Link to="https://www.linkedin.com/in/harpreet-singh-boparai-7a70a12b2/"> <FaLinkedin className="l" /></Link>
                   </div>

                </div>
                <h1>HARPREET BORHAI</h1>
                <p>Co-Founder</p>
            </div>
        </div>
    </div>
        
        </>
    )
}

export default About