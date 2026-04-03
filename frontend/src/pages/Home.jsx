import { useEffect, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, PerspectiveCamera, OrbitControls } from '@react-three/drei';
import { usePageTitle } from '../hooks/usePageTitle';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import Button from '../components/ui/Button';
import SectionLabel from '../components/ui/SectionLabel';
import ServiceCard from '../components/ui/ServiceCard';
import StatCounter from '../components/ui/StatCounter';
import TestimonialCard from '../components/ui/TestimonialCard';
import FloatingOrb from '../components/three/FloatingOrb';
import ParticleField from '../components/three/ParticleField';
import RotatingCoin from '../components/three/RotatingCoin';
import WaveBackground from '../components/three/WaveBackground';
import { SERVICES } from '../utils/constants';

// Hero Section
const HeroSection = () => {
  const contentRef = useScrollAnimation('fade-up');

  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-brown-dark">
      {/* 3D Background */}
      <div className="canvas-container z-0 opacity-60">
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={50} />
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1.5} />
          <Suspense fallback={null}>
            <Environment preset="city" />
            <ParticleField color="#E8C97A" count={300} />
            <FloatingOrb position={[4, 1, -2]} scale={1.5} color="#C9A84C" speed={1.5} />
            <FloatingOrb position={[-3, -2, -4]} scale={2} color="#8B6150" speed={1} distort={0.5} />
            <WaveBackground color="#3A2417" />
          </Suspense>
        </Canvas>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div ref={contentRef} className="max-w-4xl">
          <div className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-6 tracking-wider bg-gold/20 text-gold-light border border-gold/30 backdrop-blur-sm">
            EXCELLENCE IN FINANCIAL SERVICES
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-cream leading-[1.1] mb-6 tracking-tight">
            Empowering Your <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-light via-gold to-gold-dark">Financial Future</span>
          </h1>
          <p className="text-lg md:text-xl text-cream/80 mb-10 max-w-2xl leading-relaxed font-light">
            Expert accounting, taxation, and advisory services tailored for businesses looking to scale securely and efficiently in a dynamic world.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Button to="/contact" variant="primary" withArrow>Get a Consultation</Button>
            <Button to="/services" variant="outline">Explore Services</Button>
          </div>
        </div>
      </div>

      {/* Decorative gradient overlay */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-cream to-transparent z-10"></div>
    </section>
  );
};

// Trust Bar Section
const TrustBar = () => {
  const logos = ['Trusted by startups', 'Global Reach', '500+ Clients', 'Certified Experts']; // Placeholders for logos
  const barRef = useScrollAnimation('fade-in', { duration: 1.5 });

  return (
    <section className="py-10 bg-cream border-b border-brown/10 relative z-20">
      <div className="container mx-auto px-6 overflow-hidden">
        <div ref={barRef} className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
           {logos.map((logo, idx) => (
             <div key={idx} className="text-xl font-serif font-bold text-brown-dark uppercase tracking-widest opacity-50">
               {logo}
             </div>
           ))}
        </div>
      </div>
    </section>
  );
};

// Services Preview Section
const ServicesPreview = () => {
  const headerRef = useScrollAnimation('fade-up');
  const gridRef = useScrollAnimation('stagger-children');

  return (
    <section className="py-24 bg-cream relative">
      <div className="container mx-auto px-6">
        <div ref={headerRef} className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <SectionLabel 
            title="Our Expertise" 
            subtitle="Comprehensive financial solutions for every stage of your business."
            align="left"
          />
          <Button to="/services" variant="text" withArrow>View All Services</Button>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.slice(0, 6).map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
};

// Stats Section
const StatsSection = () => {
  return (
    <section className="py-20 bg-brown-dark relative overflow-hidden">
      {/* 3D Background */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-30 pointer-events-none">
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 0, 5]} />
          <ambientLight intensity={0.5} />
          <directionalLight position={[5, 5, 5]} intensity={2} />
          <Suspense fallback={null}>
            <RotatingCoin position={[2, 0, 0]} scale={2.5} />
          </Suspense>
        </Canvas>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-6 divide-x divide-white/10">
          <StatCounter end={15} label="Years Experience" />
          <StatCounter end={500} label="Happy Clients" />
          <StatCounter end={50} label="Expert Professionals" />
          <StatCounter end={100} label="Millions Managed" prefix="$" suffix="M+" />
        </div>
      </div>
    </section>
  );
};

// Why Choose Us
const WhyChooseUs = () => {
  const contentRef = useScrollAnimation('fade-up');
  
  return (
    <section className="py-24 bg-cream relative">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div ref={contentRef}>
            <SectionLabel 
              title="Why Choose Us" 
              subtitle="We don't just crunch numbers; we engineer your growth."
              align="left"
            />
            <div className="space-y-6 text-brown/80 text-lg leading-relaxed">
              <p>
                At Yash Finserve, we blend decades of traditional accounting expertise with modern technological tools. This unique approach allows us to provide unprecedented clarity into your financial health.
              </p>
              <p>
                We serve as your strategic partner, ensuring that every financial decision you make is backed by robust data, unshakeable compliance, and visionary planning.
              </p>
              <ul className="mt-8 space-y-4">
                {['Personalized Strategies', 'Uncompromising Accuracy', 'Proactive Tax Planning', '24/7 Priority Support'].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-gold"></div>
                    <span className="font-medium text-brown-dark">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-6">
                <Button to="/about" variant="secondary">Learn Our Story</Button>
              </div>
            </div>
          </div>
          <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl">
            {/* Using a 3D canvas instead of static image for a premium feel */}
            <div className="absolute inset-0 bg-brown-dark">
              <Canvas>
                <PerspectiveCamera makeDefault position={[0, 0, 5]} />
                <ambientLight intensity={1} />
                <pointLight position={[10, 10, 10]} intensity={1} />
                <Suspense fallback={null}>
                  <Environment preset="studio" />
                  <FloatingOrb position={[0, 0, 0]} scale={2} color="#E8C97A" distort={0.6} speed={3} />
                  <ParticleField color="#ffffff" count={100} />
                </Suspense>
              </Canvas>
            </div>
            {/* Glass panels overlapping */}
            <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl text-white">
              <h4 className="font-serif text-2xl font-bold mb-2">Innovative Solutions</h4>
              <p className="opacity-80 text-sm">Leveraging cutting-edge tools to secure your assets.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Testimonials
const Testimonials = () => {
  const headerRef = useScrollAnimation('fade-up');
  
  const testimonials = [
    {
      quote: "Yash Finserve completely transformed our financial reporting. Their attention to detail and proactive tax planning saved us a significant amount this year.",
      author: "Sarah Jenkins",
      role: "CEO",
      company: "TechFlow Solutions"
    },
    {
      quote: "The level of professionalism is unmatched. They handled our company incorporation seamlessly, allowing us to focus entirely on building our product.",
      author: "Michael Chen",
      role: "Founder",
      company: "InnovateLabs"
    },
    {
      quote: "Having them manage our payroll has been a huge relief. Accurate, always on time, and completely compliant. Highly recommended partner.",
      author: "Priya Sharma",
      role: "Operations Director",
      company: "NexGen Retail"
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-cream-dark">
      <div className="container mx-auto px-6">
        <div ref={headerRef}>
          <SectionLabel 
            title="Client Stories" 
            subtitle="Don't just take our word for it."
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {testimonials.map((t, idx) => (
            <TestimonialCard key={idx} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
};

// CTA Banner
const CTABanner = () => {
  const contentRef = useScrollAnimation('fade-up');
  
  return (
    <section className="py-24 bg-cream relative">
      <div className="container mx-auto px-6 relative z-10">
        <div ref={contentRef} className="bg-brown-dark rounded-3xl p-12 text-center shadow-2xl relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-gold rounded-full blur-3xl opacity-20"></div>
          <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-gold-light rounded-full blur-3xl opacity-20"></div>
          
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6 leading-tight">
              Ready to elevate your financial strategy?
            </h2>
            <p className="text-white/80 mb-10 text-lg">
              Schedule a free consultation with our experts today and discover how we can help you achieve your financial goals.
            </p>
            <Button to="/contact" variant="primary" withArrow className="shadow-lg shadow-gold/20">
              Get in Touch Now
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

// Main Home Component
const Home = () => {
  usePageTitle('Home');
  
  return (
    <div className="bg-cream">
      <HeroSection />
      <TrustBar />
      <ServicesPreview />
      <StatsSection />
      <WhyChooseUs />
      <Testimonials />
      <CTABanner />
    </div>
  );
};

export default Home;
