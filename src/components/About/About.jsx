import ReactTypingEffect from 'react-typing-effect';
import profileImage from '../../assets/profile.jpg';
import ParticleBackground from './ParticleBackground';

const About = () => {
  return (
    <section
      id="about"
      className="intro-texture px-[7vw] pb-12 pt-[clamp(6.75rem,19svh,14rem)] font-sans lg:px-portfolio"
    >
      <ParticleBackground />
      <div className="flex flex-col-reverse md:flex-row justify-between items-center md:gap-6 lg:gap-10">
        {/* Left Side */}
        <div className="intro-copy w-full min-w-0 md:flex-1 text-center md:text-left mt-8 md:mt-0">
          {/* Greeting */}
          <h1 className="motion-greeting intro-greeting text-3xl sm:text-4xl md:text-5xl font-bold text-[#f0f5ff] mb-2 leading-tight">
            <span className="intro-glow-anchor">Hi</span>, I am
          </h1>
          {/* Name */}
          <h2 className="motion-name text-4xl sm:text-5xl md:text-6xl font-bold text-[#f0f5ff] mb-4 leading-tight">
            Subodh
          </h2>
          {/* Skills Heading with Typing Effect */}
          <h3 className="motion-role min-h-[2.5em] break-words text-lg sm:text-2xl lg:text-3xl font-semibold mb-4 text-[#7dd3fc] leading-tight">
            <span className="text-[#f0f5ff]">I am a </span>
            <ReactTypingEffect
              text={[
                'Fullstack Developer',
                'Web Developer',
                'Coder',
                'Software Engineer',
                'App Developer',
                'Tech Enthusiast',

                
              ]}
              speed={100}
              eraseSpeed={50}
              typingDelay={500}
              eraseDelay={2000}
              cursorRenderer={(cursor) => (
                <span className="text-[#7dd3fc]">{cursor}</span>
              )}
            />
          </h3>
          {/* About Me Paragraph */}
          <p className="motion-bio text-base sm:text-lg md:text-lg text-[#a9b9d0] mb-10 mt-8 leading-relaxed">
            I am a full-stack developer with over 2 years of experience in
            building scalable web applications. Skilled in both front-end and
            back-end development, I specialize in the MERN stack and other
            modern technologies to create seamless user experiences and
            efficient solutions.
          </p>
          {/* Resume Button */}
          <a
            href="https://drive.google.com/file/d/1b4-E-hV_xky3x_3aAMKRXD_INS5kUEAh/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="motion-cta portfolio-badge portfolio-cv mt-5 inline-block px-8 py-3 text-lg font-bold"
          >
            DOWNLOAD CV
          </a>
          
        </div>
        {/* Right Side */}
        <div className="w-full min-w-0 md:flex-1 flex justify-center md:justify-end">
          <figure className="motion-portrait portrait w-44 sm:w-60 md:w-[25rem] max-w-full">
            <img src={profileImage} alt="Subodh Gangwar" fetchPriority="high" />
          </figure>
        </div>
      </div>
    </section>
  );
};

export default About;
