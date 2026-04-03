import { usePageTitle } from '../hooks/usePageTitle';
import Button from '../components/ui/Button';

const NotFound = () => {
  usePageTitle('404 - Page Not Found');

  return (
    <div className="bg-cream min-h-screen flex items-center justify-center pt-20">
      <div className="text-center px-6">
        <h1 className="text-9xl font-serif font-bold text-gold/30 mb-4">404</h1>
        <h2 className="text-4xl font-serif font-bold text-brown-dark mb-6">Page Not Found</h2>
        <p className="text-xl text-brown/70 max-w-md mx-auto mb-10">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>
        <Button to="/" variant="primary">
          Return to Homepage
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
