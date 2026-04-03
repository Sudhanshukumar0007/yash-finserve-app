import { useCountUp } from '../../hooks/useCountUp';

const StatCounter = ({ end, label, prefix = '', suffix = '+' }) => {
  const { count, ref } = useCountUp(end, 2500);

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-br from-gold-light to-gold-dark mb-2 drop-shadow-sm">
        {prefix}{count}{suffix}
      </div>
      <div className="text-sm font-medium tracking-wider uppercase text-brown/70">
        {label}
      </div>
    </div>
  );
};

export default StatCounter;
