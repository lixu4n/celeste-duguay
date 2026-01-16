import { Experience } from "@/data/experience";

interface ExperienceCardProps {
  experience: Experience;
}

export default function ExperienceCard({ experience }: ExperienceCardProps) {
  return (
    <div className="bg-gray-50/50 rounded-xl p-6 border border-gray-200/50 hover:bg-gray-50 transition-all duration-200">
      <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
        <div>
          <h3 className="text-xl font-semibold text-gray-900 mb-1">{experience.title}</h3>
          <p className="text-lg text-gray-700 font-medium">{experience.company}</p>
          <p className="text-sm text-gray-500 mt-1">{experience.location}</p>
        </div>
        <div className="mt-2 md:mt-0 md:text-right">
          <p className="text-sm font-medium text-gray-600">
            {experience.startDate} - {experience.endDate}
          </p>
          <span className="inline-block mt-1 px-3 py-1 text-xs font-medium rounded-full bg-purple-100 text-purple-700">
            {experience.type}
          </span>
        </div>
      </div>
      <ul className="space-y-2 mt-4">
        {experience.description.map((item, index) => (
          <li key={index} className="text-gray-600 flex items-start leading-relaxed">
            <span className="text-blue-500 mr-2 mt-1.5">•</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
      {experience.skills && experience.skills.length > 0 && (
        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="flex flex-wrap gap-2">
            {experience.skills.map((skill, index) => (
              <span
                key={index}
                className="px-3 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-700"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
