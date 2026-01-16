import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { experiences } from "@/data/experience";
import ExperienceCard from "@/components/ExperienceCard";

export default function Experience() {
  const handleLogoClick = () => {
    window.location.href = '/';
  };

  return (
    <>
      <Navbar onLogoClick={handleLogoClick} />
      {/* Rest of your code */}
    </>
  );
}