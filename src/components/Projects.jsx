import React from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      title: 'E-Commerce Website',
      backgroundImg: '/images/Ecommerce img.png',
      tech: 'MERN Stack (JWT Auth, Admin Dashboard, REST API)',
      githubUrl: 'https://github.com/ankitvasoya24/Dukamarket-Ecommerce-',
      liveUrl: 'https://dukamarket-frontend.onrender.com/#/',
    },
    {
      title: 'Travel Booking Platform',
      backgroundImg: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=800',
      tech: 'MERN Stack (REST APIs, Stripe)',
      githubUrl: 'https://github.com/ankitvasoya24/travel-booking-system',
      liveUrl: 'https://travel-booking-mern.netlify.app/',
    },
    {
      title: 'Recipe Finder',
      backgroundImg: '/images/recipe-finder.png',
      tech: 'React.js | Recipe API Integration',
      githubUrl: 'https://github.com/ankitvasoya24/recipe-finder',
      liveUrl: 'https://recipe-finder-web-application.netlify.app/',
    },
    {
      title: 'Weather Dashboard App',
      backgroundImg: '/images/weather.webp',
      tech: 'React.js, Weather API',
      githubUrl: 'https://github.com/ankitvasoya24/Weather-Dashboard-App',
      liveUrl: 'https://weather-app-dashbaord.netlify.app/',
    },
  ];

  return (
    <div id='projects' className='w-full bg-gray-50 dark:bg-zinc-950/50 py-16'>
      <div className='max-w-[1240px] mx-auto px-2 py-16'>
        <p className='text-xl tracking-widest uppercase text-primary-600 dark:text-primary-400 font-bold'>
          Projects
        </p>
        <h2 className='py-4 text-gray-800 dark:text-white text-3xl font-bold'>What I've Built</h2>
        <div className='grid md:grid-cols-2 gap-8'>
          {projects.map((project, index) => (
            <div key={index} className='relative flex items-center justify-center h-auto w-full shadow-xl shadow-gray-400 dark:shadow-black rounded-xl group hover:bg-gradient-to-r from-primary-500 to-purple-600 overflow-hidden'>
              <img className='rounded-xl group-hover:opacity-10 transition-opacity duration-300 w-full h-[300px] object-cover' src={project.backgroundImg} alt='/' />
              <div className='hidden group-hover:block absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] text-center w-full px-4'>
                <h3 className='text-2xl text-white tracking-wider font-bold'>{project.title}</h3>
                <p className='pb-4 pt-2 text-white font-medium'>{project.tech}</p>
                <div className='flex items-center justify-center gap-4'>
                  <a 
                    href={project.githubUrl}
                    className='flex items-center gap-2 py-3 px-6 rounded-lg bg-white text-gray-700 font-bold text-sm cursor-pointer hover:bg-gray-100 transition-colors shadow-lg'
                  >
                    <FaGithub /> GitHub
                  </a>
                  <a 
                    href={project.liveUrl}
                    className='flex items-center gap-2 py-3 px-6 rounded-lg bg-primary-700 text-white font-bold text-sm cursor-pointer hover:bg-primary-800 transition-colors shadow-lg'
                  >
                    <FaExternalLinkAlt /> Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
