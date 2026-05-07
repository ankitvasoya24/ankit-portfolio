import React, { useRef, useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import { FaGithub, FaLinkedinIn, FaWhatsapp, FaEnvelope } from 'react-icons/fa';
import { HiOutlineChevronDoubleUp } from 'react-icons/hi';

const Contact = () => {
  const form = useRef();
  const [status, setStatus] = useState('');
  const [ipInfo, setIpInfo] = useState({ ip: '', city: '', country_name: '' });

  useEffect(() => {
    fetch('https://ipapi.co/json/')
      .then(res => res.json())
      .then(data => setIpInfo({ ip: data.ip, city: data.city, country_name: data.country_name }))
      .catch(err => console.log('Error fetching IP info:', err));
  }, []);

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus('sending');

    emailjs.sendForm(
      process.env.REACT_APP_EMAILJS_SERVICE_ID, 
      process.env.REACT_APP_EMAILJS_TEMPLATE_ID, 
      form.current, 
      process.env.REACT_APP_EMAILJS_PUBLIC_KEY
    )
      .then((result) => {
          console.log('SUCCESS!', result.text);
          setStatus('success');
          form.current.reset();
          setTimeout(() => setStatus(''), 5000);
      }, (error) => {
          console.log('FAILED...', error.text);
          setStatus('error');
          setTimeout(() => setStatus(''), 5000);
      });
  };

  return (
    <div id='contact' className='w-full lg:min-h-screen py-16 flex items-center'>
      <div className='max-w-[1240px] m-auto px-2 w-full '>
        <p className='text-xl tracking-widest uppercase text-primary-600 dark:text-primary-400 font-bold'>
          Contact
        </p>
        <h2 className='py-4 text-gray-800 dark:text-white text-3xl font-bold'>Get In Touch</h2>
        <div className='grid lg:grid-cols-5 gap-8'>
          {/* left */}
          <div className='col-span-3 lg:col-span-2 w-full h-full glass rounded-xl p-8'>
            <div className='lg:p-4 h-full '>
              <div>
                <img
                  className='rounded-xl hover:scale-105 ease-in duration-300 w-full mb-6'
                  src='https://img.freepik.com/free-vector/hand-drawn-flat-design-anarchy-symbol_23-2149244760.jpg?semt=ais_hybrid&w=740&q=80'
                  alt='/'
                />
              </div>
              <div>
                <h2 className='py-2 text-gray-800 dark:text-white text-2xl font-bold'>Ankit Vasoya</h2>
                <p className='text-primary-600 dark:text-primary-400 font-medium'>Full Stack Developer</p>
                <p className='py-4 text-gray-600 dark:text-gray-400'>
                  I am available for freelance or full-time positions. Contact
                  me and let's talk.
                </p>
              </div>
              <div>
                <p className='uppercase pt-8 text-gray-800 dark:text-white font-bold'>Connect With Me</p>
                <div className='flex items-center justify-between py-4'>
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
                      className='rounded-full shadow-lg shadow-gray-400 dark:shadow-black p-4 cursor-pointer hover:scale-110 ease-in duration-300 dark:text-white'
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* right */}
          <div className='col-span-3 w-full h-auto glass rounded-xl lg:p-8'>
            <div className='p-4'>
              <form ref={form} onSubmit={sendEmail}>
                <input type='hidden' name='user_time' value={new Date().toLocaleString()} />
                <input type='hidden' name='user_ip' value={ipInfo.ip || ''} />
                <input type='hidden' name='user_location' value={ipInfo.city ? `${ipInfo.city}, ${ipInfo.country_name}` : ''} />
                <div className='grid md:grid-cols-2 gap-4 w-full py-2'>
                  <div className='flex flex-col'>
                    <label className='uppercase text-sm py-2 dark:text-gray-300'>Name</label>
                    <input
                      className='border-2 rounded-lg p-3 flex border-gray-300 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white focus:outline-none focus:border-primary-500'
                      type='text'
                      name='user_name'
                      required
                    />
                  </div>
                  <div className='flex flex-col'>
                    <label className='uppercase text-sm py-2 dark:text-gray-300'>Phone Number</label>
                    <input
                      className='border-2 rounded-lg p-3 flex border-gray-300 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white focus:outline-none focus:border-primary-500'
                      type='text'
                      name='user_phone'
                    />
                  </div>
                </div>
                <div className='flex flex-col py-2'>
                  <label className='uppercase text-sm py-2 dark:text-gray-300'>Email</label>
                  <input
                    className='border-2 rounded-lg p-3 flex border-gray-300 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white focus:outline-none focus:border-primary-500'
                    type='email'
                    name='user_email'
                    required
                  />
                </div>
                <div className='flex flex-col py-2'>
                  <label className='uppercase text-sm py-2 dark:text-gray-300'>Subject</label>
                  <input
                    className='border-2 rounded-lg p-3 flex border-gray-300 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white focus:outline-none focus:border-primary-500'
                    type='text'
                    name='subject'
                    required
                  />
                </div>
                <div className='flex flex-col py-2'>
                  <label className='uppercase text-sm py-2 dark:text-gray-300'>Message</label>
                  <textarea
                    className='border-2 rounded-lg p-3 border-gray-300 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white focus:outline-none focus:border-primary-500'
                    rows='10'
                    name='message'
                    required
                  ></textarea>
                </div>
                <button className='w-full p-4 bg-primary-600 text-white rounded-lg mt-4 font-bold hover:bg-primary-700 transition-all disabled:opacity-50' disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending...' : 'Send Message'}
                </button>
                {status === 'success' && (
                  <p className='text-green-500 mt-4 text-center font-bold'>Message sent successfully!</p>
                )}
              </form>
            </div>
          </div>
        </div>
        <div className='flex justify-center py-8'>
          <a href='#home'>
            <div className='rounded-full glass p-4 cursor-pointer hover:scale-110 transition-all duration-300 text-primary-600 dark:text-primary-400'>
              <HiOutlineChevronDoubleUp size={30} />
            </div>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Contact;
