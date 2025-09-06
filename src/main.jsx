import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import Home from "./pages/Home"
import About from './pages/About'
import Header from './component/Header.jsx';

import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Vans from './pages/Vans';


import "../server.js";
import VanDetails from './pages/VanDetails.jsx';
import Layout from './component/Layout.jsx';
import Dashboard from './pages/Host/Dashboars.jsx';
import Income from './pages/Host/Income.jsx';
import Reviews from './pages/Host/Reviews.jsx';
import Hostlayout from './component/Hostlayout.jsx';
import HostVans from './pages/Host/HostVans.jsx';
import HostVansDetailsLayout from './component/HostVansDetailsLayout.jsx';
import Details from './pages/Host/HostVansDetails/Details.jsx';
import Price from './pages/Host/HostVansDetails/Price.jsx';
import Photos from './pages/Host/HostVansDetails/Photo.jsx';
import HostVansLayout from './component/HostVansLayout.jsx';

const root = createRoot(document.getElementById('root'));

root.render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path='vans'>
            <Route index element={<Vans />} />
            <Route path=":id" element={<VanDetails />} />
          </Route>
          <Route path='host' element={<Hostlayout />} >
            <Route index element={<Dashboard />} />
            <Route path='income' element={<Income />} />
            <Route path='reviews' element={<Reviews />} />
            <Route path='vans' element={<HostVansLayout />} >
              <Route index element={<HostVans />} />
              <Route path=':id' element={<HostVansDetailsLayout />} >
                <Route index element={<Details />} />
                <Route path='price' element={<Price />} />
                <Route path='photos' element={<Photos />} />
              </Route>
            </Route>
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode >
);
