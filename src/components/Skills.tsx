import { Code2, Palette, Database, Server } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Development",
      icon: <Palette className="w-6 h-6" />,
      skills: [
        { name: "React", level: 90 },
        { name: "TypeScript", level: 85 },
        { name: "JavaScript", level: 95 },
        { name: "Tailwind CSS", level: 92 },
        { name: "HTML/CSS", level: 95 },
        { name: "Next.js", level: 60 }
      ]
    },
    {
      title: "Backend Development",
      icon: <Server className="w-6 h-6" />,
      skills: [
        { name: "Node.js", level: 88 },
        { name: "Python", level: 85 },
        { name: "Express.js", level: 82 },
        { name: "RESTful APIs", level: 90 },
        { name: "Authentication", level: 85 },
        { name: "WebSockets", level: 75 }
      ]
    },
    {
      title: "Database & Tools",
      icon: <Database className="w-6 h-6" />,
      skills: [
        { name: "PostgreSQL", level: 83 },
        { name: "MongoDB", level: 60 },
        { name: "Git", level: 90 },
        { name: "Docker", level: 70 },
        { name: "Linux", level: 90 },
        { name: "Figma", level: 80}
      ]
    }
  ];

  return (
    <section id="skills" className="min-h-screen py-20 bg-black text-white">
      <div className="container-custom section-padding">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            My <span className="text-white">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-white mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </div>

        {/* Skills Progress Section */}
        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          {skillCategories.map((category) => (
            <div 
              key={category.title}
              className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-white/20 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-white/10 rounded-xl">
                  {category.icon}
                </div>
                <h3 className="text-2xl font-bold text-white">{category.title}</h3>
              </div>

              <div className="space-y-6">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300 font-medium">{skill.name}</span>
                      <span className="text-white text-sm font-semibold">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-2">
                      <div 
                        className="bg-white h-2 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Learning Section */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold mb-4 flex items-center justify-center gap-3">
              <Code2 className="w-8 h-8 text-white" />
              Currently Learning & Exploring
            </h3>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Always expanding my skillset with new technologies and best practices
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {[
              "GraphQL",
              "React Native",
              "Kubernetes",
              "Machine Learning",
              "Three.js",
              "Serverless Architecture"
            ].map((tech) => (
              <div 
                key={tech}
                className="px-6 py-3 border border-white/20 rounded-lg text-gray-300 hover:text-white hover:border-white/40 transition-all duration-200 group relative"
              >
                {tech}
                <div className="absolute -top-2 -right-2 w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;