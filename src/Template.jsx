import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { useState, useEffect } from 'react';

export default function Template() {
  const location = useLocation();
  const isProjectDetail = location.pathname.startsWith('/project/');

  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved ? saved === "dark" : true;
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  return (
    <>
      {/* Jangan tampilkan navbar di halaman detail */}
      {!isProjectDetail && <Navbar isDark={isDark} setIsDark={setIsDark} />}
      
      <Outlet context={{ isDark, setIsDark }} />
      
      <Footer />
    </>
  );
}
