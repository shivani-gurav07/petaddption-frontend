import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

import Nav from './components/Nav';
import Home from './components/Home';
import Register from './components/Ragister';
import Pet from './components/Petfind';
import Find from './components/FindApet'; // ✅ fixed path
import Dog from './components/Dog1';
import Aboutus from './components/Aboutus'; 
import Log from './components/log';
import Nature from './components/Donet';
import Vole from './components/Volunteer';
import DogDetails from "./components/DogDetails";
// import User from './components/Userinfo';
import Userinfo from "./components/Userinfo";



function App() {
  return (
    <Router>
      <Nav />
      <br /><br /><br /><br /><br />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Register" element={<Register />} />
        <Route path="/Pet" element={<Pet />} /> {/* ✅ Petfind linked */}
        <Route path="/Find" element={<Find />} /> {/* ✅ Fixed syntax */}
        <Route path="/Dog" element={<Dog />} /> {/* ✅ Fixed syntax */}
         {/* <Route path="/Dog1/:id" element={<Dog />} /> */}
       <Route path="/Aboutus" element={<Aboutus />} />
        <Route path="/Log" element={<Log />} />
        <Route path="/Nature"  element={< Nature/>} />
        <Route path="/Vole" element={<Vole/>} />
        {/* <Route path="/DogDetails" element={<DogDetails/>}/> */}
         <Route path="/details/:id" element={<DogDetails />} />
        <Route path="/Userinfo" element={<Userinfo />} />



      </Routes>
    </Router>
  );
}

export default App;
