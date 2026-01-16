import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { education } from "@/data/education";
import { skills } from "@/data/skills";

export default function About() {
  const handleLogoClick = () => {
    window.location.href = '/';
  };

  return (
    <>
      <Navbar onLogoClick={handleLogoClick} />
      <main className="min-h-screen">
        {/* Your existing about page code */}
      </main>
      <Footer />
    </>
  );
}