import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Contact() {
  const handleLogoClick = () => {
    window.location.href = '/';
  };

  return (
    <>
      <Navbar onLogoClick={handleLogoClick} />
      <main className="min-h-screen">
        <section className="py-20 bg-gradient-to-br from-lavender-50 via-blush-50 to-blue-50">
          {/* Your existing contact page code */}
        </section>
      </main>
      <Footer />
    </>
  );
}