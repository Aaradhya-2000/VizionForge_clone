import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './layout';
import Home from './pages/home';

import About from "./pages/About"
import Ourservice from './pages/OurService';
import Service from './Pages_1/Service';
import Do from './Pages_1/Do';
import Goal from './Pages_1/Goal';
import Sector from './Pages_1/Sector';
import Approach from './Pages_1/Approach';
// import ContactForm from './Pages_1/Contact';
import  "./dark.css"
import Contact from "./pages/Contact"
import Blogs from './pages/blog';
import Dash from "./pages_2/dash"
import Low from "./pages_2/low"
import Out from "./pages_2/out"
import Battle from "./pages_2/battle"
import Ui from "./pages_2/ui"


function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Parent Route (Layout) */}
        <Route path="/" element={<Layout />}>
          {/* Index route will render Home by default */}
          <Route index element={<Home />} />
          
          {/* Nested route for service */}
          <Route path="home" element={<Home />}>
           
          
          </Route>
          <Route path='about' element={<About/>}/>
          <Route path='ourservice' element={<Ourservice/>}>
          <Route index element={<Service/>}/>
           <Route path='service' element={<Service/>}/>
           
           <Route path='do' element ={<Do/>}/>
           <Route path='goals' element={<Goal/>}/>
           <Route path='sector' element={<Sector/>}/>
           <Route path='approach' element={<Approach/>}/>
          
          
          </Route>
          <Route path='contact' element={<Contact/>}/>
          <Route path='blog' element={<Blogs/>}>
          <Route index element={<Dash/>}/>
           <Route path='dash' element={<Dash/>}/>
           <Route path='low' element={<Low/>}/>
           <Route path='out' element={<Out/>}/>
           <Route path='battle' element={<Battle/>}/>
           <Route path='ui' element={<Ui/>}/>
          
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
