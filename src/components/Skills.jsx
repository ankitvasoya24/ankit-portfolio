import React from 'react';
import { 
  FaHtml5, FaCss3Alt, FaJsSquare, FaReact, 
  FaNodeJs, FaGitAlt 
} from 'react-icons/fa';
import { SiMongodb, SiBootstrap, SiMysql, SiCplusplus, SiC, SiExpress } from 'react-icons/si';

const Skills = () => {
  const skills = [
    { name: 'HTML', icon: <FaHtml5 className='text-orange-500' /> },
    { name: 'CSS', icon: <FaCss3Alt className='text-blue-500' /> },
    { name: 'JavaScript', icon: <FaJsSquare className='text-yellow-400' /> },
    { name: 'Bootstrap', icon: <SiBootstrap className='text-purple-600' /> },
    { name: 'React', icon: <FaReact className='text-cyan-400' /> },
    { name: 'Node.js', icon: <FaNodeJs className='text-green-500' /> },
    { name: 'Express', icon: <SiExpress className='text-black dark:text-white' /> },
    { name: 'MongoDB', icon: <SiMongodb className='text-green-600' /> },
    { name: 'MySQL', icon: <SiMysql className='text-blue-500' /> },
    { name: 'Git', icon: <FaGitAlt className='text-orange-600' /> },
    { name: 'C', icon: <SiC className='text-blue-600' /> },
    { name: 'C++', icon: <SiCplusplus className='text-blue-700' /> },
  ];

  return (
    <div id='skills' className='w-full lg:h-screen p-2 flex items-center py-16'>
      <div className='max-w-[1240px] mx-auto flex flex-col justify-center h-full'>
        <p className='text-xl tracking-widest uppercase text-primary-600 dark:text-primary-400 font-bold'>
          Skills
        </p>
        <h2 className='py-4 text-gray-800 dark:text-white text-3xl font-bold'>What I Can Do</h2>
        <div className='grid grid-cols-2 lg:grid-cols-4 gap-8'>
          {skills.map((skill, index) => (
            <div key={index} className='glass p-6 rounded-xl hover:scale-105 ease-in duration-300 group'>
              <div className='grid grid-cols-2 gap-4 justify-center items-center'>
                <div className='m-auto text-4xl group-hover:scale-110 transition-transform'>
                  {skill.icon}
                </div>
                <div className='flex flex-col items-center justify-center'>
                  <h3 className='font-semibold text-gray-800 dark:text-gray-200'>{skill.name}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;
