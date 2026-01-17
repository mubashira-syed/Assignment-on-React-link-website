import React from 'react'
import Navbar from './components/Navbar';
import Footerbb from './components/Footer';
import { Route, Routes } from 'react-router-dom';
import Home from './Pages/Home';
import Aboutme from './Pages/Aboutme';
import Contact from './Pages/Contact'
import Lawn from './Pages/lawn';
import Kids from './Pages/Kids';
import 'bootstrap/dist/css/bootstrap.min.css';

import Cart from './components/Cart';
// import ProductList from './components/ProductList';
// import { useState } from 'react';




function App() {
 return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Aboutme" element={<Aboutme />} />

        <Route path='/Contact' element={<Contact />} />
        <Route path='/Aboutme' element={<Lawn />} />
        <Route path='/Kids' element={<Kids />} />
      </Routes>
    </div>
  );
}

export default App


