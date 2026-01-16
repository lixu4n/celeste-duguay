import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";

export default function Projects() {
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