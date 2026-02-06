import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustBar from "./components/TrustBar";
import ClinicInfo from "./components/ClinicInfo";
import MedicalTeam from "./components/MedicalTeam";
import Booking from "./components/Booking";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <ClinicInfo />
        <MedicalTeam />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
