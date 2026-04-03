import { Quote } from 'lucide-react';

const TestimonialCard = ({ quote, author, role, company }) => {
  return (
    <div className="bg-white p-10 rounded-3xl shadow-sm border border-cream h-full flex flex-col relative">
      <Quote size={40} className="text-gold/20 absolute top-8 right-8" />
      
      <p className="text-lg text-brown-dark/80 italic mb-8 grow relative z-10 leading-relaxed font-serif">
        "{quote}"
      </p>
      
      <div className="mt-auto flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-cream-dark flex items-center justify-center text-brown font-bold text-xl uppercase">
          {author.charAt(0)}
        </div>
        <div>
          <div className="font-bold text-brown-dark">{author}</div>
          <div className="text-sm text-brown/60">{role}, {company}</div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
