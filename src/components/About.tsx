import { Code2, Palette, Database } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="min-h-screen py-20 bg-black text-white">
      <div className="container-custom section-padding">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              About <span className="text-white">Me</span>
            </h2>
            <div className="w-24 h-1 bg-white mx-auto mb-6"></div>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Passionate developer crafting digital solutions that make a difference
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Text Content */}
            <div className="space-y-8">
              {/* Introduction */}
              <div>
                <h3 className="text-2xl font-bold mb-4">Hello, I'm Mahlet Belay</h3>
                <p className="text-gray-300 text-lg leading-relaxed">
                  A 4th year Software Engineering student based in Addis Ababa, Ethiopia, 
                  focused on Full-Stack Development. I bridge the gap between elegant design 
                  and robust functionality.
                </p>
              </div>

              {/* Specialties */}
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-white/10 rounded-lg mt-1">
                    <Palette className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-2">Frontend Focus</h4>
                    <p className="text-gray-300">
                      I specialize in creating intuitive, responsive user interfaces 
                      that provide exceptional user experiences.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2 bg-white/10 rounded-lg mt-1">
                    <Code2 className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-2">Clean Code Advocate</h4>
                    <p className="text-gray-300">
                      I believe in writing maintainable, efficient code that stands 
                      the test of time and scales with your needs.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2 bg-white/10 rounded-lg mt-1">
                    <Database className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-2">Problem Solver</h4>
                    <p className="text-gray-300">
                      I love tackling complex challenges and transforming them into 
                      simple, elegant solutions.
                    </p>
                  </div>
                </div>
              </div>

              {/* Tech Stack */}
              <div>
                <h4 className="text-xl font-semibold mb-4">Technologies I Work With</h4>
                <div className="flex flex-wrap gap-3">
                  {['React', 'Node.js', 'Python', 'Tailwind CSS', 'PostgreSQL'].map((tech) => (
                    <span 
                      key={tech}
                      className="px-4 py-2 border border-white/20 rounded-lg text-gray-300 hover:bg-white/5 hover:border-white/40 transition-all duration-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Visual Elements */}
            <div className="relative">
              {/* Pattern Background */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
              
              {/* Content Card */}
              <div className="relative glass-effect rounded-2xl p-8 border-glow">
                <div className="space-y-6">
                  {/* Education */}
                  <div className="text-center">
                    <h4 className="text-lg font-semibold text-gray-300 mb-2">Education</h4>
                    <p className="text-white font-medium">4th Year Software Engineering</p>
                    <p className="text-gray-400 text-sm">Addis Ababa, Ethiopia</p>
                  </div>

                  {/* Focus Areas */}
                  <div className="text-center">
                    <h4 className="text-lg font-semibold text-gray-300 mb-4">Focus Areas</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center">
                        <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                          <Palette className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-sm text-gray-300">UI/UX Design</span>
                      </div>
                      <div className="text-center">
                        <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                          <Code2 className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-sm text-gray-300">Web Development</span>
                      </div>
                    </div>
                  </div>

                  {/* Status */}
                  <div className="text-center pt-4 border-t border-white/10">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5">
                      <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                      <span className="text-sm text-gray-300">Open to collaborations</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;