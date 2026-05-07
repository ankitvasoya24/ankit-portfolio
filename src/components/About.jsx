import React from 'react';

const About = () => {
  return (
    <div id='about' className='w-full md:h-screen p-2 flex items-center py-16 bg-gray-50 dark:bg-zinc-950/50'>
      <div className='max-w-[1240px] m-auto md:grid grid-cols-3 gap-8'>
        <div className='col-span-2'>
          <p className='uppercase text-xl tracking-widest text-primary-600 dark:text-primary-400 font-bold'>
            About
          </p>
          <h2 className='py-4 text-gray-800 dark:text-white text-3xl font-bold'>Who I Am</h2>
          <p className='py-2 text-gray-600 dark:text-gray-400 text-lg'>
            I am a passionate Full Stack Developer specializing in the MERN stack. I build modern, responsive web applications with a focus on performance, scalability, and user experience.
          </p>
          <p className='py-2 text-gray-600 dark:text-gray-400 text-lg'>
            I have developed real-world projects such as an E-commerce website and a Travel Booking platform, implementing features like JWT authentication, REST APIs, and admin dashboards. I enjoy turning ideas into functional products and continuously learning new technologies.
          </p>
          <p className='py-2 text-gray-600 dark:text-gray-400 text-lg mb-6'>
            Currently pursuing my MCA, I am actively improving my development skills and exploring advanced concepts in full-stack development.
          </p>
          <a href='#projects' className='py-2 text-gray-600 dark:text-gray-400 text-lg underline cursor-pointer hover:text-primary-500 transition-colors'>
            Check out some of my latest projects.
          </a>
        </div>
        <div className='w-full max-w-[350px] h-auto m-auto glass rounded-2xl flex items-center justify-center p-4 hover:scale-105 ease-in duration-300 mt-8 md:mt-24'>
          <div className='w-full h-full rounded-xl bg-gradient-to-br from-primary-500 to-purple-600 opacity-80 flex items-center justify-center text-white text-2xl font-bold'>
            <img 
              src="/images/night-coding-workspace.jpg" 
              alt="developer" 
              className='rounded-xl object-cover w-full h-full hover:scale-110 transition-all duration-500'
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
