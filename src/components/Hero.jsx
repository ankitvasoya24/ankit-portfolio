import React from 'react';
import { HiArrowNarrowRight, HiDownload } from 'react-icons/hi';

import { Typewriter } from 'react-simple-typewriter';

const Hero = () => {
  return (
    <div id='home' className='w-full h-screen text-center flex items-center justify-center pt-20 overflow-hidden'>
      <div className='max-w-[1240px] w-full h-full mx-auto p-2 flex justify-center items-center relative'>
        
        {/* Animated Background Blob */}
        <div className='absolute top-20 left-20 w-72 h-72 bg-primary-500/20 rounded-full blur-[100px] -z-10 animate-pulse'></div>
        <div className='absolute bottom-20 right-20 w-72 h-72 bg-purple-500/20 rounded-full blur-[100px] -z-10 animate-pulse' style={{ animationDelay: '1s' }}></div>

        <div className='z-10'>
          <p className='uppercase text-sm tracking-widest text-gray-600 dark:text-gray-400 mb-4'>
            LET'S BUILD SOMETHING TOGETHER
          </p>
          <h1 className='py-4 text-gray-800 dark:text-white text-4xl sm:text-6xl md:text-7xl font-bold'>
            Hi, I'm <span className='text-gradient'>Ankit</span>
          </h1>
          <h1 className='py-2 text-gray-800 dark:text-white text-2xl sm:text-4xl md:text-6xl font-bold'>
            A{' '}
            <span className='text-primary-600 dark:text-primary-400'>
              <Typewriter
                words={['Full Stack Developer', 'Frontend Developer', 'Backend Developer', 'MERN Stack Developer']}
                loop={0}
                cursor
                cursorStyle='|'
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={1000}
              />
            </span>
          </h1>
          <p className='py-6 text-gray-600 dark:text-gray-400 max-w-[70%] m-auto text-lg'>
          I specialize in building modern, responsive, and scalable web applications.  
With a strong focus on clean code and performance, I create seamless digital experiences that solve real-world problems.</p>
          <div className='flex flex-col sm:flex-row items-center justify-center gap-4 py-4'>
            <a href='#projects' className='group flex items-center gap-2 px-8 py-3 bg-primary-600 text-white rounded-full font-bold hover:bg-primary-700 transition-all shadow-lg shadow-primary-500/30 w-64 sm:w-auto justify-center'>
              View Work
              <HiArrowNarrowRight className='group-hover:rotate-90 transition-transform duration-300' />
            </a>
            <a 
              href='/resume.pdf' 
              download 
              className='group flex items-center gap-2 px-8 py-3 glass rounded-full font-bold hover:bg-gray-100 dark:hover:bg-zinc-800 transition-all shadow-lg w-64 sm:w-auto justify-center text-gray-800 dark:text-white'
            >
              Download CV
              <HiDownload className='group-hover:translate-y-1 transition-transform duration-300' />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
