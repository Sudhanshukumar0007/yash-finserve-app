import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const ServiceCard = ({ service }) => {
  const Icon = Icons[service.icon] || Icons.FileText;

  return (
    <Link 
      to={service.slug}
      className="group block bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-cream hover:-translate-y-2 relative overflow-hidden"
    >
      {/* Decorative gradient blob */}
      <div className="absolute -right-8 -top-8 w-32 h-32 bg-gold/10 rounded-full blur-2xl group-hover:bg-gold/20 transition-colors duration-500"></div>
      
      <div className="relative z-10">
        <div className="w-14 h-14 bg-cream rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-gold/10 transition-transform duration-300">
          <Icon size={28} className="text-gold-dark" />
        </div>
        
        <h3 className="text-xl font-serif font-bold text-brown-dark mb-3 group-hover:text-gold-dark transition-colors">
          {service.title}
        </h3>
        
        <p className="text-brown/80 mb-6 leading-relaxed line-clamp-2">
          {service.shortDesc}
        </p>
        
        <div className="text-gold font-medium flex items-center gap-2 group-hover:gap-3 transition-all">
          Learn More <Icons.ArrowRight size={16} />
        </div>
      </div>
    </Link>
  );
};

export default ServiceCard;
