import { usePageTitle } from '../hooks/usePageTitle';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import SectionLabel from '../components/ui/SectionLabel';
import ServiceCard from '../components/ui/ServiceCard';
import Button from '../components/ui/Button';
import { SERVICES } from '../utils/constants';

const ServicesIndex = () => {
  usePageTitle('Our Services');
  const headerRef = useScrollAnimation('fade-up');
  const gridRef = useScrollAnimation('stagger-children');

  return (
    <div className="bg-cream min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div ref={headerRef} className="mb-16">
          <SectionLabel 
            title="Our Services" 
            subtitle="Expert Financial Solutions for Growing Businesses"
          />
          <p className="text-center max-w-2xl mx-auto text-brown/80 text-lg mt-4">
            We provide a comprehensive suite of financial, taxation, and advisory services designed to streamline your operations and maximize your growth potential.
          </p>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        <div className="bg-white rounded-3xl p-12 text-center shadow-sm border border-gold/20 max-w-4xl mx-auto">
          <h3 className="text-3xl font-serif font-bold text-brown-dark mb-4">
            Need a custom solution?
          </h3>
          <p className="text-brown/80 mb-8 max-w-xl mx-auto">
            Every business is unique. Contact us to discuss your specific requirements and we'll tailor a service package just for you.
          </p>
          <Button to="/contact" variant="primary" withArrow>
            Talk to an Expert
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ServicesIndex;
