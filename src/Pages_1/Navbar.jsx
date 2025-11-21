
import logo from "../images/logo.jpeg"
import { Link } from "react-router-dom";
import useDarkMode from "../Pages_1/dark"
import ThemeToggle from "./themeToggle";
    //    <Navbar darkMode={isDarkMode} setDarkMode={setIsDarkMode}  />
const Navbar = ({ isDarkMode , setIsDarkMode })=>{
    const {  toggleDarkMode } = useDarkMode();
    const toggleTheme = () => {
        const newTheme = isDarkMode ? "light" : "dark";
        setIsDarkMode(!isDarkMode);
        document.body.classList.remove("dark", "light");
        document.body.classList.add(newTheme);
        localStorage.setItem("theme", newTheme);
      };
        
    return(
        <>
         <div className="navbar edit">
            <div className="nav">
                <div className="img">
                    <img src={logo} alt="img"/>
                    
                </div>
                <ul className="name-link">
             <li><Link to="home" className="a dark-1">Home</Link></li>
             <li><Link to="about" className="a  dark-1">About Us</Link></li>
             <li><Link to="ourservice" className="a  dark-1">Our Service</Link></li>
             <li><Link to="blog" className="a  dark-1" >Blog</Link></li>
             <li><Link to="contact" className="a  dark-1">Contact</Link></li>
  
                    
                </ul>
                <button><a href="#">Let's Talk</a></button>
              <ThemeToggle toggleTheme={toggleTheme} />
            </div>
        </div>
        
        
        </>
    )
}

export default Navbar;