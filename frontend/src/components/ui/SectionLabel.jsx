import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const SectionLabel = ({ title, subtitle, align = 'center', light = false }) => {
  const alignClass = align === 'center' ? 'mx-auto text-center' : align === 'right' ? 'ml-auto text-right' : 'text-left';
  const labelRef = useScrollAnimation('fade-up');

  return (
    <div ref={labelRef} className={`max-w-3xl mb-16 ${alignClass}`}>
      <div className={`inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-4 tracking-wider uppercase border ${
        light 
          ? 'bg-cream/10 border-cream/20 text-cream' 
          : 'bg-gold/10 border-gold/20 text-gold-dark'
      }`}>
        {title}
      </div>
      <h2 className={`text-3xl md:text-5xl font-serif font-bold tracking-tight leading-tight ${
        light ? 'text-white' : 'text-brown-dark'
      }`}>
        {subtitle}
      </h2>
    </div>
  );
};

export default SectionLabel;
