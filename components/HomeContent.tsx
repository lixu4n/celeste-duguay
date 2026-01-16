import Link from "next/link";

export default function HomeContent() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Hi, I&apos;m <span className="text-blue-600">Celeste</span>
        </h1>
        <p className="text-xl text-gray-700 mb-2">
          Software Developer & Technical Consultant
        </p>
        <p className="text-lg text-gray-600 leading-relaxed">
          Building impactful solutions with Python, React, and cloud technologies. 
          Passionate about creating accessible, user-centered applications.
        </p>
      </div>
      
      <div className="pt-4 border-t border-gray-200">
        <p className="text-base text-gray-600 mb-6 leading-relaxed">
          I&apos;m a software developer and technical consultant passionate about building 
          impactful solutions that make a difference. With experience spanning full-stack 
          development, cloud-native deployments, and data-driven automation, I bring a 
          holistic approach to solving complex technical challenges.
        </p>
        <p className="text-base text-gray-600 mb-6 leading-relaxed">
          Currently pursuing my Honours Bachelor of Science in Computer Science with a 
          minor in Digital Humanities at the University of Ottawa, I&apos;m always 
          exploring the intersection of technology and human-centered design.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors"
          >
            Get In Touch
          </Link>
        </div>
      </div>
    </div>
  );
}
