import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { usePageTitle } from '../hooks/usePageTitle';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { CONTACT_INFO } from '../utils/constants';
import Button from '../components/ui/Button';
import SectionLabel from '../components/ui/SectionLabel';
import { contactService } from '../utils/api';

const Contact = () => {
  usePageTitle('Contact Us');
  const headerRef = useScrollAnimation('fade-up');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    setSubmitStatus(null);
    try {
      const response = await contactService.submitForm(data);
      console.log("Form submission success:", response);
      setSubmitStatus('success');
      reset();
    } catch (error) {
      console.error("Submission failed:", error.response?.data || error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-cream min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div ref={headerRef} className="mb-16">
          <SectionLabel 
            title="Get in Touch" 
            subtitle="Let's Discuss Your Financial Future"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
          
          {/* Contact Info */}
          <div>
            <h3 className="text-3xl font-serif font-bold text-brown-dark mb-6">Contact Information</h3>
            <p className="text-brown/80 mb-10 leading-relaxed text-lg">
              Our team of experts is ready to assist you. Reach out to us via phone, email, or by filling out the form.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm text-gold-dark">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-brown-dark text-lg mb-1">Office Address</h4>
                  <p className="text-brown/80">{CONTACT_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm text-gold-dark">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-brown-dark text-lg mb-1">Phone Number</h4>
                  <a href={`tel:${CONTACT_INFO.phone}`} className="text-brown/80 hover:text-gold transition-colors">
                    {CONTACT_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm text-gold-dark">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-brown-dark text-lg mb-1">Email Address</h4>
                  <a href={`mailto:${CONTACT_INFO.email}`} className="text-brown/80 hover:text-gold transition-colors">
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </div>
            </div>
            
            {/* Map Placeholder */}
            <div className="w-full h-64 bg-brown-dark/5 rounded-2xl mt-12 overflow-hidden border border-brown/10 flex items-center justify-center">
              <span className="text-brown/40 font-medium">Interactive Map</span>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-10 rounded-3xl shadow-lg border border-gold/10">
            <h3 className="text-2xl font-serif font-bold text-brown-dark mb-6">Send us a message</h3>
            
            {submitStatus === 'success' && (
              <div className="mb-6 p-4 bg-green-50 text-green-700 rounded-lg border border-green-200">
                Thank you! Your message has been sent successfully. We will get back to you shortly.
              </div>
            )}
            
            {submitStatus === 'error' && (
              <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-lg border border-red-200">
                There was an error sending your message. Please try again later.
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-brown-dark mb-2">Full Name</label>
                <input 
                  type="text"
                  className={`w-full px-4 py-3 rounded-xl border ${errors.name ? 'border-red-500' : 'border-brown/20'} focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold bg-cream/30 transition-colors`}
                  {...register('name', { required: 'Name is required' })}
                  placeholder="John Doe"
                />
                {errors.name && <span className="text-red-500 text-xs mt-1">{errors.name.message}</span>}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-brown-dark mb-2">Email Address</label>
                  <input 
                    type="email"
                    className={`w-full px-4 py-3 rounded-xl border ${errors.email ? 'border-red-500' : 'border-brown/20'} focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold bg-cream/30 transition-colors`}
                    {...register('email', { 
                      required: 'Email is required',
                      pattern: { value: /^\S+@\S+$/i, message: 'Invalid email address' }
                    })}
                    placeholder="john@example.com"
                  />
                  {errors.email && <span className="text-red-500 text-xs mt-1">{errors.email.message}</span>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-brown-dark mb-2">Phone Number</label>
                  <input 
                    type="tel"
                    className="w-full px-4 py-3 rounded-xl border border-brown/20 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold bg-cream/30 transition-colors"
                    {...register('phone')}
                    placeholder="(555) 123-4567"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-brown-dark mb-2">Service of Interest</label>
                <select 
                  className="w-full px-4 py-3 rounded-xl border border-brown/20 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold bg-cream/30 transition-colors"
                  {...register('service')}
                >
                  <option value="">Select a service...</option>
                  <option value="Financial Record-Keeping">Financial Record-Keeping</option>
                  <option value="Taxation Services">Taxation Services</option>
                  <option value="Payroll Management">Payroll Management</option>
                  <option value="Financial Reporting">Financial Reporting</option>
                  <option value="Financial Advisory">Financial Advisory</option>
                  <option value="Company Incorporation & LLP">Company Incorporation & LLP</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-brown-dark mb-2">Message</label>
                <textarea 
                  rows="5"
                  className={`w-full px-4 py-3 rounded-xl border ${errors.message ? 'border-red-500' : 'border-brown/20'} focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold bg-cream/30 transition-colors resize-none`}
                  {...register('message', { required: 'Message is required' })}
                  placeholder="How can we help you?"
                ></textarea>
                {errors.message && <span className="text-red-500 text-xs mt-1">{errors.message.message}</span>}
              </div>

              <Button type="submit" variant="primary" disabled={isSubmitting} className="w-full flex items-center justify-center gap-2 text-lg">
                {isSubmitting ? 'Sending...' : (
                  <>Send Message <Send size={20} /></>
                )}
              </Button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
