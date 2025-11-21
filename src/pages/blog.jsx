import { Link,Outlet } from "react-router-dom";
import { useState } from "react";
import a1 from "../images/Blog/a1.jpeg"
import a5 from "../images/Blog/a5.jpeg"
import a6 from "../images/Blog/a6.jpeg"
import ContactForm from "../Pages_1/Contact";
const Blogs = ()=>{
    const [Search,setSearch] = useState("");
    return(
        <>
          <div className="Blogs">
             <div className="blog-row">
                <div className="blog-col">
                   <Outlet/>

                </div>
                <div className="blog-coll">
                    <div className="blog-s">
                        <label htmlFor="">Search</label> <br /><br />
                        <div style={{display:"flex"}}>
                        <input type="text"  onChange={(e)=>{setSearch(e.target.value)}}  />
                        <button>Search</button> 
                        
                        </div>
                    </div>
                    <div className="blog-s">
                        <h1 style={{marginTop:"40px",marginBottom:"10px"}}>Recent Post</h1>
                        <h1 className="h" >___</h1>
                        <ul className="list">
                            <li><Link className="b" to="dash" >Beyond Dashboards: Why the Next Climate Tech Wave Must Start with Materials-led AI</Link></li>
                            <li><Link className="b" to="ui">
                            Top 5 UI UX Design Guidelines to Boost Engagement

                            </Link></li>
                            <li>
                                <Link className="b" to="low">
                                How Low-Code No-Code Platforms Eliminate Shadow IT Risks
                                </Link>
                            </li>
                            <li>
                                <Link className="b" to="battle">
                                Are You Preparing for Yesterday’s Battles?
                                </Link>
                            </li>
                            <li>
                                <Link className="b" to="out">
                                VizionForge: Top OutSystems Partner in India
                                </Link>
                            </li>
                         </ul>
                    </div>

                    <div className="blog-s">
                      <h1 style={{marginTop:"40px",marginBottom:"10px"}}>Recent Post</h1>
                      <h1 className="h" >___</h1>
                      <ul className="list">
                        <li>
                          <div className="img">
                            <img src={a1} alt="" />
                            <Link className="b" to="dash">
                            Beyond Dashboards: Why the Next Climate Tech Wave Must Start with Materials-led AI
                            </Link>
                          </div>
                          
                        </li>
                        <li>
                          <div className="img">
                            <img src={a5} alt="" />
                            <Link className="b" to="ui">
                            Top 5 UI UX Design Guidelines to Boost Engagement
                            </Link>
                          </div>
                          
                        </li>
                        <li>
                          <div className="img">
                            <img src={a6} alt="" />
                            <Link className="b" to="low">
                            How Low-Code No-Code Platforms Eliminate Shadow IT Risks
                            </Link>
                          </div>
                          
                        </li>
                      </ul>



                    </div>
                    

                </div>
             </div>
             <div className="blog-row-1">
               <ContactForm/>
             </div>
          </div>
        
        
        </>
    )
}

export default Blogs;