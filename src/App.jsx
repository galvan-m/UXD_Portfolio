import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Import your components
import Header from './Header';
import Home from './Home';
import Projects from './Projects';
import Resume from './Resume';
import Contact from './Contact';

export default function App() {
    return (
        <BrowserRouter>
            {/* The Header stays outside the Routes so it appears on every page */}
            <Header />

            <main>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/projects" element={<Projects />} />
                    <Route path="/resume" element={<Resume />} />
                    <Route path="/contact" element={<Contact />} />
                </Routes>
            </main>
        </BrowserRouter>
    );
}