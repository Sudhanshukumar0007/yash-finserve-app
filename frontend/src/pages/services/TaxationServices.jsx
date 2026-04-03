import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, PerspectiveCamera } from '@react-three/drei';
import { usePageTitle } from '../../hooks/usePageTitle';
import Button from '../../components/ui/Button';
import FloatingOrb from '../../components/three/FloatingOrb';

const TaxationServices = () => {
  usePageTitle('Taxation Services');

  return (
    <div className="bg-cream min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <div className="order-2 lg:order-1 h-[500px] bg-brown-dark rounded-3xl overflow-hidden relative shadow-2xl">
            <Canvas>
              <PerspectiveCamera makeDefault position={[0, 0, 5]} />
              <ambientLight intensity={0.5} />
              <pointLight position={[10, 10, 5]} intensity={1.5} />
              <Suspense fallback={null}>
                <Environment preset="city" />
                <FloatingOrb position={[0, 0, 0]} scale={2} color="#8B6150" distort={0.5} speed={2} />
              </Suspense>
            </Canvas>
          </div>

          <div className="order-1 lg:order-2">
            <div className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-6 tracking-wider bg-gold/10 text-gold-dark border border-gold/20">
              COMPLIANCE & PLANNING
            </div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-brown-dark mb-6 leading-tight">
              Taxation Services
            </h1>
            <p className="text-lg text-brown/80 mb-8 leading-relaxed">
              Navigate complex tax laws with confidence. We offer strategic tax planning and accurate filing services for individuals, startups, and corporations to optimize liabilities and ensure total compliance.
            </p>
            <ul className="space-y-4 mb-10">
              {['Corporate & Individual Tax Returns', 'GST / VAT Compliance', 'Strategic Tax Planning', 'Audit Representation'].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-gold"></div>
                  <span className="font-medium text-brown-dark">{item}</span>
                </li>
              ))}
            </ul>
            <Button to="/contact" variant="primary">Schedule Planning Session</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaxationServices;
