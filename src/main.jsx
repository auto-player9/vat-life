import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import Home from "./component/Pages/Home"
import About from './component/Pages/About'

import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

const root = createRoot(document.getElementById('root'));

root.render(
  <StrictMode>
    <BrowserRouter>
      <header>
        <Link className="site-logo" to="/">#VanLife</Link>
        <nav>
          <Link to="/about">About</Link>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
