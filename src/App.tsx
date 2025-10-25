import Header from "./components/Header";
import Ad from "./sections/Ad";
import CallToAction from "./sections/CallToAction";
import Footer from "./sections/Footer";
import Hero from "./sections/Hero";
import HowIWork from "./sections/HowIWork";
import Projects from "./sections/Projects";
import Services from "./sections/Services";
import Showcases from "./sections/Showcases";
import Testimonials from "./sections/Testimonials";

export default function App(): JSX.Element {
  return (
    <>
      <Header />
      <main className="w-full">
        <Hero />
        <Projects />
        <Showcases />
        <Testimonials />
        <HowIWork />
        <Services />
        <Ad />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
