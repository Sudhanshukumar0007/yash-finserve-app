import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, PerspectiveCamera } from '@react-three/drei';
import { usePageTitle } from '../../hooks/usePageTitle';
import Button from '../../components/ui/Button';
import RotatingCoin from '../../components/three/RotatingCoin';

const FinancialRecordKeeping = () => {
  usePageTitle('Financial Record Keeping');

  return (
    <div className="bg-cream min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <div className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-6 tracking-wider bg-gold/10 text-gold-dark border border-gold/20">
              CORE ACCOUNTING
            </div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-brown-dark mb-6 leading-tight">
              Financial Record Keeping
            </h1>
            <p className="text-lg text-brown/80 mb-8 leading-relaxed">
              Accurate, up-to-date, and compliant bookkeeping is the foundation of any successful business. We manage your daily transactions with precision, giving you clear visibility into your cash flow and financial health.
            </p>
            <ul className="space-y-4 mb-10">
              {['Daily Transaction Processing', 'Bank & Credit Card Reconciliation', 'Accounts Payable & Receivable', 'Month-End Closing'].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-gold"></div>
                  <span className="font-medium text-brown-dark">{item}</span>
                </li>
              ))}
            </ul>
            <Button to="/contact" variant="primary">Consult with an Expert</Button>
          </div>
          
          <div className="h-[500px] bg-brown-dark rounded-3xl overflow-hidden relative shadow-2xl">
            {/* 3D Conceptual Element */}
            <Canvas>
              <PerspectiveCamera makeDefault position={[0, 0, 5]} />
              <ambientLight intensity={1} />
              <pointLight position={[10, 10, 10]} intensity={1} />
              <Suspense fallback={null}>
                <Environment preset="studio" />
                <RotatingCoin position={[0, 0, 0]} scale={2.5} />
              </Suspense>
            </Canvas>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinancialRecordKeeping;
