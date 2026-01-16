import { education } from "@/data/education";
import { skills } from "@/data/skills";

export default function AboutContent() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">About Me</h2>
        <div className="space-y-4 text-gray-700 leading-relaxed">
          <p>
            I&apos;m a software developer and technical consultant passionate about building 
            impactful solutions that make a difference. With experience spanning full-stack 
            development, cloud-native deployments, and data-driven automation, I bring a 
            holistic approach to solving complex technical challenges.
          </p>
          <p>
            Currently pursuing my Honours Bachelor of Science in Computer Science with a 
            minor in Digital Humanities at the University of Ottawa, I&apos;m always 
            exploring the intersection of technology and human-centered design.
          </p>
          <p>
            When I&apos;m not coding, you&apos;ll find me contributing to open-source 
            projects, exploring new frameworks, or working on personal projects that combine 
            my interests in NLP, computer vision, and user experience design.
          </p>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-4">Education</h3>
        <div className="space-y-4">
          {education.map((edu, index) => (
            <div
              key={index}
              className="bg-gradient-to-r from-lavender-50 to-blush-50 rounded-xl p-4 border border-lavender-100"
            >
              <h4 className="text-lg font-semibold text-gray-800 mb-1">{edu.degree}</h4>
              <p className="text-purple-600 font-medium">{edu.institution}</p>
              <div className="flex flex-col sm:flex-row sm:justify-between text-sm text-gray-600 mt-2">
                <span>{edu.location}</span>
                <span>Expected: {edu.graduationDate}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-4">Technical Skills</h3>
        <div className="grid md:grid-cols-3 gap-4">
          {skills.map((category, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-4 border border-gray-200"
            >
              <h4 className="text-sm font-semibold text-gray-700 mb-3">{category.category}</h4>
              <ul className="space-y-2">
                {category.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="text-sm text-gray-600 flex items-center">
                    <span className="text-lavender-400 mr-2">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}