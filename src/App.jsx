import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PipelineSection from './components/PipelineSection';
import GuardrailsSection from './components/GuardrailsSection';
import DemoPreviewSection from './components/DemoPreviewSection';
import QuickStartSection from './components/QuickStartSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#030305] text-zinc-100">
      <Navbar />
      <main>
        <Hero />
        <PipelineSection />
        <GuardrailsSection />
        <DemoPreviewSection />
        <QuickStartSection />
      </main>
      <Footer />
    </div>
  );
}
