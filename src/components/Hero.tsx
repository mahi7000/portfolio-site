import { ChevronDown, Github, Linkedin, Mail } from 'lucide-react';

const Hero = () => {
  const scrollToProjects = () => {
    const element = document.querySelector('#projects');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative bg-black text-white">
      {/* Background Pattern */}
      {/* <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"></div> */}
      
      <div className="container-custom section-padding text-center relative z-10">
        {/* Main Content */}
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm mb-8 mt-">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-300">Available for new opportunities</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6">Mahlet Belay Mulugeta</h1>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-gradient">Full-Stack Developer</span>
          </h1>

          {/* Subtitle */}
          <p className="text-l sm:text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            I build exceptional digital experiences with modern technologies. 
            Focused on creating scalable solutions and intuitive user interfaces.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button 
              onClick={scrollToProjects}
              className="px-8 py-4 bg-white text-black font-semibold rounded-lg hover:bg-gray-100 transition-all duration-200 transform hover:scale-105 border border-white"
            >
              View My Work
            </button>
            <a 
              href="#contact"
              className="px-8 py-4 border border-white/30 text-white font-semibold rounded-lg hover:bg-white/5 transition-all duration-200 transform hover:scale-105"
            >
              Get In Touch
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center justify-center gap-6 mb-16">
            <a 
              href="https://github.com/mahi7000" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 border border-white/20 rounded-lg hover:bg-white/5 hover:border-white/40 transition-all duration-200 group"
            >
              <Github className="w-6 h-6 text-gray-300 group-hover:text-white" />
            </a>
            <a 
              href="https://www.linkedin.com/in/mahlet-belay-472223279/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 border border-white/20 rounded-lg hover:bg-white/5 hover:border-white/40 transition-all duration-200 group"
            >
              <Linkedin className="w-6 h-6 text-gray-300 group-hover:text-white" />
            </a>
            <a 
              href="mailto:mahlet7000@gmail.com"
              className="p-3 border border-white/20 rounded-lg hover:bg-white/5 hover:border-white/40 transition-all duration-200 group"
            >
              <Mail className="w-6 h-6 text-gray-300 group-hover:text-white" />
            </a>
          </div>

          {/* Scroll Indicator */}
          <div className='flex justify-center'>
            <button 
                onClick={scrollToProjects}
                className="flex flex-col items-center gap-2 text-gray-400 hover:text-white transition-colors duration-200 group"
            >
                <span className="text-sm">Explore More</span>
                <ChevronDown className="w-5 h-5 animate-bounce group-hover:animate-none" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent"></div>
    </section>
  );
};

export default Hero;