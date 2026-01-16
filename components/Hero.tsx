import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-lavender-50 via-blush-50 to-blue-50 py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-sage-700 mb-6">
            Hi, I&apos;m <span className="text-lavender-600">Celeste</span>
          </h1>
          <p className="text-xl md:text-2xl text-sage-600 mb-4 max-w-3xl mx-auto">
            Software Developer & Technical Consultant
          </p>
          <p className="text-lg text-sage-500 mb-8 max-w-2xl mx-auto">
            Building impactful solutions with Python, React, and cloud technologies. 
            Passionate about creating accessible, user-centered applications.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/projects"
              className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-lavender-500 text-white font-medium hover:bg-lavender-600 transition-all hover:shadow-lg transform hover:-translate-y-0.5"
            >
              View My Work
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3 rounded-full border-2 border-lavender-400 text-lavender-600 font-medium hover:bg-lavender-50 transition-all"
            >
              Get In Touch
            </Link>
          </div>
        </div>
      </div>
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-blush-200 rounded-full opacity-20 blur-2xl"></div>
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-blue-200 rounded-full opacity-20 blur-2xl"></div>
    </section>
  );
}
