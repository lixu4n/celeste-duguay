import { experiences } from "@/data/experience";
import ExperienceCard from "@/components/ExperienceCard";

export default function ExperienceContent() {
  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Work Experience
        </h2>
        <p className="text-gray-600">
          A timeline of my professional journey, showcasing growth in software
          development, technical consulting, and system architecture.
        </p>
      </div>

      <div className="space-y-6">
        {experiences.map((experience, index) => (
          <div key={index}>
            <ExperienceCard experience={experience} />
          </div>
        ))}
      </div>
    </div>
  );
}
