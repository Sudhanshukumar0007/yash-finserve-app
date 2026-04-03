import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, PerspectiveCamera } from '@react-three/drei';
import { usePageTitle } from '../../hooks/usePageTitle';
import Button from '../../components/ui/Button';
import WaveBackground from '../../components/three/WaveBackground';

const FinancialReporting = () => {
  usePageTitle('Financial Reporting');

  return (
    <div className="bg-cream min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <div className="order-2 lg:order-1 h-[500px] bg-brown-dark rounded-3xl overflow-hidden relative shadow-2xl flex items-center justify-center">
            <Canvas>
              <PerspectiveCamera makeDefault position={[0, 0, 5]} />
              <ambientLight intensity={0.5} />
              <pointLight position={[10, 10, 5]} intensity={1.5} />
              <Suspense fallback={null}>
                <Environment preset="city" />
                <WaveBackground color="#C9A84C" wireframe={true} />
              </Suspense>
            </Canvas>
          </div>

          <div className="order-1 lg:order-2">
            <div className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-6 tracking-wider bg-gold/10 text-gold-dark border border-gold/20">
              DATA & INSIGHTS
            </div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-brown-dark mb-6 leading-tight">
              Financial Reporting
            </h1>
            <p className="text-lg text-brown/80 mb-8 leading-relaxed">
              Transform raw data into actionable insights. We provide comprehensive, easy-to-understand financial reports that give stakeholders the clarity needed to make critical business decisions.
            </p>
            <ul className="space-y-4 mb-10">
              {['Profit & Loss Statements', 'Balance Sheet Preparation', 'Cash Flow Analysis', 'Custom Management Dashboards'].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-gold"></div>
                  <span className="font-medium text-brown-dark">{item}</span>
                </li>
              ))}
            </ul>
            <Button to="/contact" variant="primary">Design Your Dashboard</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinancialReporting;
