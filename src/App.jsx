import { Routes, Route } from 'react-router-dom';
import React from 'react';
import Header from './Components/Header';
import Main from './Components/Main';
import Contact from './Components/Contact';
import AboutMe from './Components/AboutMe';
import Projects from './Components/Projects';
import './App.css';

export default function App() {
  return (
  <>
    <Header />
    <Routes>
      <Route path="/" element={<Main />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/about" element={<AboutMe />} />
      <Route path="/projects" element={<Projects />} />
    </Routes>
  </>
  );
}