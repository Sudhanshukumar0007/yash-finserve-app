import { AnimatePresence } from 'framer-motion';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ScrollProgress from './components/ui/ScrollProgress';
import PageWrapper from './components/layout/PageWrapper';
import Home from './pages/Home';
import ServicesIndex from './pages/ServicesIndex';
import About from './pages/About';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';
import FinancialRecordKeeping from './pages/services/FinancialRecordKeeping';
import TaxationServices from './pages/services/TaxationServices';
import PayrollManagement from './pages/services/PayrollManagement';
import FinancialReporting from './pages/services/FinancialReporting';
import FinancialAdvisory from './pages/services/FinancialAdvisory';
import CompanyIncorporation from './pages/services/CompanyIncorporation';

function App() {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollProgress />
      <Navbar />
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
            <Route path="/services" element={<PageWrapper><ServicesIndex /></PageWrapper>} />
            <Route path="/about" element={<PageWrapper><About /></PageWrapper>} />
            <Route path="/contact" element={<PageWrapper><Contact /></PageWrapper>} />
            <Route path="/services/financial-record-keeping" element={<PageWrapper><FinancialRecordKeeping /></PageWrapper>} />
            <Route path="/services/taxation-services" element={<PageWrapper><TaxationServices /></PageWrapper>} />
            <Route path="/services/payroll-management" element={<PageWrapper><PayrollManagement /></PageWrapper>} />
            <Route path="/services/financial-reporting" element={<PageWrapper><FinancialReporting /></PageWrapper>} />
            <Route path="/services/financial-advisory" element={<PageWrapper><FinancialAdvisory /></PageWrapper>} />
            <Route path="/services/company-incorporation" element={<PageWrapper><CompanyIncorporation /></PageWrapper>} />
            <Route path="*" element={<PageWrapper><NotFound /></PageWrapper>} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}

export default App;
