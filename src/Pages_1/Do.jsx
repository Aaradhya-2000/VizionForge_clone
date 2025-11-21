
import b1 from '../images/5/d1.jpeg'
import b2 from '../images/5/d2.jpeg'
import b3 from '../images/5/d3.jpeg'
// import b4 from '../images/5/b4.jpeg'

import { useState } from 'react'

const Do =()=>{
     const [img1,setImg1] = useState(b1);
     const hover = ()=>{
        let c1  = document.querySelector(".a");
        c1.addEventListener("mouseover",()=>{
            setImg1(b2);
        })
     }
    //  hover();

    
    return(
        
            
        
        
        <>

       

         
<div className="build">
        <div className="build-h">
            <h1 style={{marginTop:"20px"}}>What We Build</h1>


        </div>
        <div className="build-cont">
            <div className="content">

                Build in <br/> 45 days

            </div>
            <div className="content">
                Reduced claim <br/> cycle by 30%
            </div>
            <div className="content">
                Suzlon:

                <p>Contract Clarity</p>
            </div>
            
        </div>
    </div>
        
      
        </>
    )
}

export default Do


// const Do =()=>{
//     return(
//         <>
        
//         v
        
//         </>
//     )
// }

// export default Do