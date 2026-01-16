import { Mail, Github, Linkedin, MapPin } from 'lucide-react';

export default function ContactContent() {
  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Get In Touch</h2>
        <p className="text-gray-600">
          I&apos;m always interested in hearing about new opportunities, collaborations, 
          or just having a chat about technology and innovation.
        </p>
      </div>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <a 
            href="mailto:duguay.celeste@gmail.com" 
            className="flex items-center gap-4 p-4 bg-red-50 rounded-lg hover:bg-red-100 transition-colors group"
          >
            <div className="p-3 bg-red-500 rounded-lg group-hover:scale-110 transition-transform">
              <Mail className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="font-semibold text-gray-800">Email</p>
              <p className="text-sm text-gray-600">duguay.celeste@gmail.com</p>
            </div>
          </a>

          <a 
            href="https://github.com" 
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors group"
          >
            <div className="p-3 bg-gray-800 rounded-lg group-hover:scale-110 transition-transform">
              <Github className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="font-semibold text-gray-800">GitHub</p>
              <p className="text-sm text-gray-600">@celeste</p>
            </div>
          </a>

          <a 
            href="https://linkedin.com/in/celeste" 
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors group"
          >
            <div className="p-3 bg-blue-600 rounded-lg group-hover:scale-110 transition-transform">
              <Linkedin className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="font-semibold text-gray-800">LinkedIn</p>
              <p className="text-sm text-gray-600">Celeste Duguay</p>
            </div>
          </a>

          <div className="flex items-center gap-4 p-4 bg-green-50 rounded-lg">
            <div className="p-3 bg-green-500 rounded-lg">
              <MapPin className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="font-semibold text-gray-800">Location</p>
              <p className="text-sm text-gray-600">Clarence-Rockland, ON</p>
            </div>
          </div>
        </div>

       
      </div>
    </div>
  );
}