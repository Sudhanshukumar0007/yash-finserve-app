import { usePageTitle } from '../hooks/usePageTitle';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import SectionLabel from '../components/ui/SectionLabel';
import Button from '../components/ui/Button';

const About = () => {
  usePageTitle('About Us');
  const section1Ref = useScrollAnimation('fade-up');
  const section2Ref = useScrollAnimation('fade-up');

  return (
    <div className="bg-cream min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6">
        
        {/* Intro Section */}
        <div ref={section1Ref} className="max-w-4xl mx-auto text-center mb-24">
          <SectionLabel 
            title="Our Story" 
            subtitle="Building Trust Through Financial Excellence"
          />
          <p className="text-lg text-brown/80 leading-relaxed mt-8 text-left md:text-center">
            Founded with a vision to simplify complex financial landscapes, Yash Finserve has grown into a trusted partner for businesses across sectors. We believe that robust accounting and proactive advisory are the cornerstones of any successful enterprise.
          </p>
          <p className="text-lg text-brown/80 leading-relaxed mt-4 text-left md:text-center">
            Our team of certified professionals combines decades of traditional experience with modern digital tools to deliver unprecedented value, accuracy, and strategic insight to our clients.
          </p>
        </div>

        {/* Values Section */}
        <div ref={section2Ref} className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {[
            { title: 'Integrity', desc: 'Uncompromising ethical standards and complete transparency in all our dealings.' },
            { title: 'Excellence', desc: 'A commitment to delivering the highest quality of work with meticulous attention to detail.' },
            { title: 'Innovation', desc: 'Continuously adopting new technologies to provide faster, more secure, and better financial insights.' }
          ].map((value, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-gold/10">
              <div className="w-12 h-12 bg-gold/10 flex items-center justify-center rounded-xl font-serif font-bold text-gold-dark text-xl mb-6">
                0{idx + 1}
              </div>
              <h3 className="text-2xl font-serif font-bold text-brown-dark mb-4">{value.title}</h3>
              <p className="text-brown/80 leading-relaxed">{value.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-brown-dark rounded-3xl p-12 text-center text-white relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Ready to work with us?</h2>
            <Button to="/contact" variant="primary">Contact Our Team</Button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;
