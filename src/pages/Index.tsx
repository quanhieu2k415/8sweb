import TopBar from "@/components/TopBar";
import Navigation from "@/components/Navigation";
import HeroBanner from "@/components/HeroBanner";
import ProgramSection from "@/components/ProgramSection";
import RegistrationForm from "@/components/RegistrationForm";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50">
        <TopBar />
        <Navigation />
      </header>
      <main>
        <HeroBanner />
        <ProgramSection />
        <RegistrationForm />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
