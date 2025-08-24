import { useState, useEffect } from 'react';

interface Skill {
  name: string;
  proficiency: number;
  color: string;
}

const About = () => {
  const [animatedSkills, setAnimatedSkills] = useState<Skill[]>([]);

  const skills: Skill[] = [
    { name: 'C++', proficiency: 90, color: 'from-blue-500 to-cyan-500' },
    { name: 'Python', proficiency: 85, color: 'from-green-500 to-emerald-500' },
    { name: 'React', proficiency: 80, color: 'from-blue-600 to-blue-400' },
    { name: 'TypeScript', proficiency: 75, color: 'from-blue-400 to-indigo-500' },
    { name: 'JavaScript', proficiency: 80, color: 'from-yellow-500 to-orange-500' },
    { name: 'Java', proficiency: 70, color: 'from-orange-500 to-red-500' },
    { name: 'HTML/CSS', proficiency: 85, color: 'from-pink-500 to-purple-500' },
    { name: 'C', proficiency: 75, color: 'from-gray-500 to-slate-500' },
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedSkills(skills);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="about" className="section-padding gradient-bg">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Motivated and detail-oriented software engineering student passionate about AI automation and full-stack development
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Personal Introduction */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-white mb-4">
              My Journey
            </h3>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                I'm a Computer Science student at Graphic Era Hill University with a CGPA of 9.16, passionate about 
                creating innovative solutions through technology. My journey in software development began with curiosity 
                and has evolved into a deep love for solving complex problems through elegant code.
              </p>
              <p>
                I specialize in full-stack development, AI automation, and natural language processing. I'm skilled in 
                React, TypeScript, Python, and modern development workflows, with a proven ability to learn quickly 
                and deliver efficient, real-world solutions.
              </p>
              <p>
                I've improved task execution efficiency by 60% through automation and collaboration in team-based 
                environments. I'm eager to contribute to innovative development teams where problem-solving, creativity, 
                and code quality are valued.
              </p>
            </div>

            {/* Education Section */}
            <div className="mt-8">
              <h4 className="text-xl font-semibold text-white mb-4">Education</h4>
              <div className="space-y-3">
                <div className="bg-surface/30 p-4 rounded-lg">
                  <h5 className="font-semibold text-primary">Bachelor's Degree: Computer Science</h5>
                  <p className="text-gray-400">Graphic Era Hill University • 2023 – 2027</p>
                  <p className="text-gray-300">CGPA: 9.16 • Dehradun, India</p>
                </div>
                <div className="bg-surface/30 p-4 rounded-lg">
                  <h5 className="font-semibold text-primary">Senior Secondary</h5>
                  <p className="text-gray-400">Rainbow Public School • 2022 – 2023</p>
                  <p className="text-gray-300">Percentage: 92.6% • Srinagar Garhwal, Uttarakhand</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Skills */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-white mb-6">
              Technical Skills
            </h3>
            <div className="space-y-4">
              {skills.map((skill, index) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300 font-medium">{skill.name}</span>
                    <span className="text-primary font-semibold">
                      {animatedSkills[index]?.proficiency || 0}%
                    </span>
                  </div>
                  <div className="w-full bg-surface rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out`}
                      style={{
                        width: `${animatedSkills[index]?.proficiency || 0}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Certifications */}
            <div className="mt-8">
              <h4 className="text-xl font-semibold text-white mb-4">Certifications</h4>
              <div className="space-y-3">
                <div className="bg-surface/30 p-3 rounded-lg">
                  <p className="text-primary font-medium">Computer Vision and Image Processing - NPTEL</p>
                  <p className="text-gray-400 text-sm">November 2024</p>
                </div>
                <div className="bg-surface/30 p-3 rounded-lg">
                  <p className="text-primary font-medium">Well-Architected Proficient - Amazon Web Service</p>
                  <p className="text-gray-400 text-sm">April 2025</p>
                </div>
                <div className="bg-surface/30 p-3 rounded-lg">
                  <p className="text-primary font-medium">Gen AI Study Jam - Google</p>
                  <p className="text-gray-400 text-sm">October 2024</p>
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
