import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Map from "../components/Map";
import Archive from "../components/Archive";
import Community from "../components/Community";
import Events from "../components/Events";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Map />
      <Archive />
      <Community />
      <Events />
      <Footer />
    </>
  );
}
