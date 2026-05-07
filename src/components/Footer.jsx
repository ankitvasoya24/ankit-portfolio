import React from 'react';
import { FaGithub, FaLinkedinIn, FaWhatsapp, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className='w-full py-12 bg-white dark:bg-zinc-950 border-t border-gray-100 dark:border-zinc-900'>
      <div className='max-w-[1240px] mx-auto px-4'>
        <div className='flex flex-col md:flex-row justify-between items-center gap-8'>
          <div className='text-center md:text-left'>
            <h2 className='text-2xl font-bold text-primary-600 dark:text-primary-400 tracking-tighter'>
              ANKIT.
            </h2>
            <p className='text-gray-500 dark:text-gray-400 mt-2 max-w-xs'>
              Designing and developing beautiful, functional web experiences with a focus on user experience.
            </p>
          </div>
          
          <div className='flex items-center gap-6'>
            {[
              { icon: <FaLinkedinIn />, link: 'https://www.linkedin.com/in/ankit-vasoya-5221822ba' },
              { icon: <FaGithub />, link: 'https://github.com/ankitvasoya24' },
              { icon: <FaWhatsapp />, link: 'https://wa.me/917622006981' },
              { icon: <FaEnvelope />, link: 'mailto:vasoyaankit65@gmail.com' },
            ].map((social, index) => (
              <a
                key={index}
                href={social.link}
                target='_blank'
                rel='noreferrer'
                className='p-3 rounded-full glass hover:text-primary-500 transition-all hover:scale-110 text-gray-700 dark:text-gray-300'
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
        
        <div className='mt-12 pt-8 border-t border-gray-100 dark:border-zinc-900 text-center text-sm text-gray-500 dark:text-gray-500'>
          <p>&copy; {new Date().getFullYear()} Ankit. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
