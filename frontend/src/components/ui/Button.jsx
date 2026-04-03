import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Button = ({ 
  children, 
  variant = 'primary', 
  to = null, 
  href = null, 
  onClick = null, 
  className = '', 
  withArrow = false,
  type = 'button',
  disabled = false
}) => {
  const baseStyles = "inline-flex items-center justify-center gap-2 font-medium rounded-full transition-all duration-300 shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-gold text-white hover:bg-gold-dark px-8 py-3.5",
    secondary: "bg-brown text-white hover:bg-brown-dark px-8 py-3.5",
    outline: "bg-transparent border-2 border-gold text-gold hover:bg-gold hover:text-white px-7 py-3",
    text: "bg-transparent text-gold hover:text-gold-dark px-2 py-2 shadow-none hover:shadow-none hover:-translate-y-0.5"
  };

  const combinedStyles = `${baseStyles} ${variants[variant]} ${className}`;

  const InnerContent = () => (
    <>
      {children}
      {withArrow && <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={`${combinedStyles} group`}>
        <InnerContent />
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={`${combinedStyles} group`}>
        <InnerContent />
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={`${combinedStyles} group`} disabled={disabled}>
      <InnerContent />
    </button>
  );
};

export default Button;
