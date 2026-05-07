import React, { useState, useEffect } from 'react';
import { HiMenuAlt3, HiX, HiMoon, HiSun } from 'react-icons/hi';

const Navbar = ({ theme, toggleTheme }) => {
  const [nav, setNav] = useState(false);
  const [shadow, setShadow] = useState(false);

  useEffect(() => {
    const handleShadow = () => {
      if (window.scrollY >= 90) {
        setShadow(true);
      } else {
        setShadow(false);
      }
    };
    window.addEventListener('scroll', handleShadow);
    return () => window.removeEventListener('scroll', handleShadow);
  }, []);

  const handleNav = () => setNav(!nav);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 w-full h-20 z-[100] transition-all duration-300 ${
        shadow ? 'glass' : 'bg-transparent'
      }`}
    >
      <div className='flex justify-between items-center w-full h-full px-4 md:px-10 2xl:px-16'>
        <a href='#home' className='text-2xl font-bold tracking-tighter text-primary-600 dark:text-primary-400'>
          ANKIT.
        </a>

        <div className='hidden md:flex items-center'>
          <ul className='flex'>
            {navLinks.map((link, index) => (
              <li key={index} className='ml-10 text-sm uppercase hover:text-primary-500 transition-colors dark:text-gray-300'>
                <a href={link.href}>{link.name}</a>
              </li>
            ))}
          </ul>
          
          <button
            onClick={toggleTheme}
            className='ml-10 p-2 rounded-full bg-gray-200 dark:bg-zinc-800 text-gray-800 dark:text-yellow-400 transition-all hover:scale-110 active:scale-95 shadow-lg'
          >
            {theme === 'dark' ? <HiSun size={20} /> : <HiMoon size={20} />}
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className='md:hidden flex items-center gap-4'>
           <button
            onClick={toggleTheme}
            className='p-2 rounded-full bg-gray-200 dark:bg-zinc-800 text-gray-800 dark:text-yellow-400'
          >
            {theme === 'dark' ? <HiSun size={20} /> : <HiMoon size={20} />}
          </button>
          <div onClick={handleNav} className='cursor-pointer dark:text-white'>
            {nav ? <HiX size={30} /> : <HiMenuAlt3 size={30} />}
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={
          nav
            ? 'md:hidden fixed left-0 top-0 w-full h-screen bg-black/70 backdrop-blur-sm transition-opacity duration-300'
            : ''
        }
      >
        <div
          className={
            nav
              ? 'fixed left-0 top-0 w-[75%] sm:w-[60%] md:w-[45%] h-screen bg-[#ecf0f3] dark:bg-zinc-950 p-10 ease-in duration-500 shadow-2xl'
              : 'fixed left-[-100%] top-0 p-10 ease-in duration-500'
          }
        >
          <div>
            <div className='flex w-full items-center justify-between'>
              <span className='text-xl font-bold text-primary-600 dark:text-primary-400'>ANKIT.</span>
              <div
                onClick={handleNav}
                className='rounded-full shadow-lg shadow-gray-400 dark:shadow-black p-3 cursor-pointer hover:scale-105 ease-in duration-300'
              >
                <HiX />
              </div>
            </div>
            <div className='border-b border-gray-300 my-4'>
              <p className='w-[85%] md:w-[90%] py-4 dark:text-gray-400'>
                Let's build something legendary together.
              </p>
            </div>
          </div>
          <div className='py-4 flex flex-col'>
            <ul className='uppercase'>
              {navLinks.map((link, index) => (
                <li
                  key={index}
                  onClick={() => setNav(false)}
                  className='py-4 text-sm hover:text-primary-500 dark:text-gray-300'
                >
                  <a href={link.href}>{link.name}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
