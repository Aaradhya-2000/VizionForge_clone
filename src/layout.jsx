
 
// import { Outlet } from "react-router-dom";
import { Link ,Outlet} from "react-router-dom"

import vizion from "../src/images/vizion.jpeg"
// import { CiClock1 } from "react-icons/ci";
import link from "../src/images/link.jpeg";
import { CgAlarm } from "react-icons/cg";
import { FaPhoneAlt } from "react-icons/fa";
import { useState } from "react";
import { FaTelegram } from "react-icons/fa";
import { useEffect  } from "react";
// import { useState } from "react";
import Navbar from "./Pages_1/Navbar";
const Layout = ()=>{

    const [email,setEmail] = useState("");

   const [isDarkMode, setIsDarkMode] = useState(false);
   useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme === "dark") {
      setIsDarkMode(true);
      document.body.classList.add("dark");
      document.body.classList.remove("light");
    } else {
      setIsDarkMode(false);
      document.body.classList.add("light");
      document.body.classList.remove("dark");
    }
  }, []);



    const handleInput = (e)=>{
        
        setEmail(e.target.value)
    }

    useEffect(() => {
        const elements = document.querySelectorAll('.scroll-animate');
    
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add('active');
              } else {
                entry.target.classList.remove('active');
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
        
        <div className="hero-section">

        
       <Navbar darkMode={isDarkMode} setDarkMode={setIsDarkMode}  />

</div>

        <Outlet/>

  <footer className="footer" >
    <div className="footer-1">
        <div className="foot">
            <div className="fot-col-1">
                <Link to="www.vizionforze.com" ><img src={vizion} alt="" /></Link>
                <p>Solving Deep Business Problems That Matters</p>
                <Link to="https://www.linkedin.com/company/vizioners"><img src={link} alt="img" style={{height:"30px",width:"30px"}}/></Link>
            </div>

            <div className="fot-col-1">
                <h1 style={{marginLeft:"27px"}}>Services</h1>
                <ul>
                    <li>Low Code  No Code</li>
                    <li>Think Studio</li>
                    <li>Application Modernization</li>
                    <li>Sustainability</li>
                </ul>
            </div>
            <div className="fot-col-1">
                <h1 style={{marginLeft:"27px"}}>Contact Info</h1>
                <ul>
                    <li id="t">WeWork , 78/9, Vaishnavi Signature, Outer  Ring Rd, <br /> Bellandur, Bengaluru, Karnataka 560103</li>
                   <li>
                    <div>
                   <CgAlarm id="clock"/>
                    <p>Office Hours: <br /> 24 * 7</p>
                   </div>
                
                   </li>
                   <li>
                    <div>
                        < FaPhoneAlt id="clock"/>
                        <p>
                           Phone: <br />
                            +91 70422 97604
                        </p>

                    </div>
                   </li>
                    
                </ul>
            </div>
           
            
        </div>
        <div className="one">
         <h1 style={{marginRight:"29px"}}>Subscribe to Our Newsletter</h1>



            <div className="text">
             <p>Get the latest updates directly in your inbox.</p>

  <input type="text" onChange={handleInput} placeholder="Enter Email"/>

  <button> <Link className="a"> Subscribe </Link> <FaTelegram className="icon"/> </button>
</div>
</div>

        


    </div>
    <div className="footer-2">
        Copyrights 2024 All Right's Reserved by <span>VizionForge</span>
    </div>

  </footer>
        
        </>
    )
}

export default Layout;