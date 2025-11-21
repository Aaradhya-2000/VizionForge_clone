import { Link,Outlet } from "react-router-dom";
import { useEffect } from "react";

const Ourservice = ()=>{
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

<div className="testimonials scroll-animate zoom-in" style={{marginTop:"100px",padding:"60px"}}>
            <h1 style={{color:"#603594"}}>Our Services</h1>
            <p className="p" style={{color:"white",fontSize:"22px",marginTop:"20px"}}>
            At VizionForge, we specialize in providing innovative and impactful digital transformation services. Our expertise in low code/no code solutions, combined with our design-centric approach, ensures that we deliver fast, efficient, and customized solutions to meet your business needs.
            </p>
            
        </div>
        
        <div className="fields scroll-animate slide-left">
          <div className="field-one">
             <div className="list">
             <ul>
               <li><Link to="service" className="a">Service</Link></li>
               <li><Link to="sector" className="a">Sector</Link></li>
               <li><Link to="goals" className="a">Goals in 2024-27</Link></li>
               <li><Link to="approach" className="a">Approach to Low Code No Code</Link></li>
               <li><Link to="do" className="a">How We Do It</Link></li>
            </ul>
             </div>
             <div className="list-1">
                 <Outlet/>
             </div>
          </div>
        </div>
        
        </>
    )
}

export default Ourservice;