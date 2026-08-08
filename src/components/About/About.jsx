import React from 'react';
import ReactTypingEffect from 'react-typing-effect';
import Tilt from 'react-parallax-tilt';
import profileImage from '../../assets/DevanshPhoto.jpeg';
import Resume from '../../assets/DevanshSinghResume_B_TECHCompScience.pdf';
const About = () => {
  return (
    <section
      id="about"
      className="py-4 px-[7vw] md:px-[7vw] lg:px-[20vw] font-sans mt-16 md:mt-24 lg:mt-32"
    >
      <div className="flex flex-col-reverse md:flex-row justify-between items-center">
        {/* Left Side */}
        <div className="md:w-1/2 text-center md:text-left mt-8 md:mt-0">
          {/* Greeting */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2 leading-tight">
            Hi, I am
          </h1>
          {/* Name */}
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
            Devansh Singh
          </h2>
          {/* Skills Heading with Typing Effect */}
          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 text-glow-maroon leading-tight">
            <span className="text-white">I am a </span>
            <ReactTypingEffect
              text={[
                'Data Analyst',
                'Python Automation Developer',
                'Software Engineer',
                'Problem Solver',
              ]}
              speed={100}
              eraseSpeed={50}
              typingDelay={500}
              eraseDelay={2000}
              cursorRenderer={(cursor) => (
                <span className="text-glow-maroon">{cursor}</span>
              )}
            />
          </h3>
          {/* About Me Paragraph */}
          <p className="text-base sm:text-lg md:text-lg text-gray-400 mb-10 mt-8 leading-relaxed">
            I'm a Computer Science graduate who turns messy, real-world data
            into clear business insights and automates the repetitive work
            around it. Skilled in Python, SQL, and building interactive
            dashboards with Pandas, Plotly, and Streamlit, I enjoy finding the
            story hidden in raw data and the workflow that shouldn't be done
            by hand.
          </p>
          {/* Resume Button */}
            <a
            href={Resume}
            download="DevanshSinghResume_B_TECHCompScience.pdf"
            className="inline-block text-white py-3 px-8 rounded-full mt-5 text-lg font-bold transition duration-300 transform hover:scale-105 shadow-maroon-glow"
            style={{
              background: 'linear-gradient(90deg, #800000, #cc0000)', /* maroon gradient */
            }}
          >
            DOWNLOAD CV
          </a>
        </div>
        {/* Right Side */}
        <div className="md:w-1/2 flex justify-center md:justify-end">
          <Tilt
            className="w-48 h-48 sm:w-64 sm:h-64 md:w-[30rem] md:h-[30rem] border-4 border-maroon rounded-full"
            tiltMaxAngleX={20}
            tiltMaxAngleY={20}
            perspective={1000}
            scale={1.05}
            transitionSpeed={1000}
            gyroscope={true}
          >
            <img
              src={profileImage}
              alt="Devansh Singh"
              className="w-full h-full rounded-full object-cover drop-shadow-[0_10px_20px_rgba(128,0,0,0.5)]"
            />
          </Tilt>
        </div>
      </div>
    </section>
  );
};
export default About;
