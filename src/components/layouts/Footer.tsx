import { Link } from 'react-router-dom';
import { Heart, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Youtube, Send, Sparkles, Shield, Award, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Logo from '@/components/ui/Logo';
import { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail('');
      }, 3000);
    }
  };

  return (
    <footer className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border-t border-slate-600/20 overflow-hidden">
      {/* Enhanced Background with Glassmorphism */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-teal-600/8 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-slate-500/8 rounded-full blur-3xl"></div>
      </div>

      {/* Newsletter Section with Glass Effect */}
      <div className="relative border-b border-slate-600/20 overflow-hidden">
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/60 via-teal-900/20 to-slate-900/60 backdrop-blur-sm"></div>
        
        <div className="container relative z-10 mx-auto px-4 py-8 md:py-10">
          <div className="flex flex-col items-center justify-between gap-10 xl:flex-row">
            <div className="text-center xl:text-left space-y-4">
              <div className="flex items-center justify-center xl:justify-start gap-2 mb-3">
                <Sparkles className="h-5 w-5 text-teal-400" />
                <span className="text-xs font-semibold text-teal-400 uppercase tracking-[0.15em]">Newsletter</span>
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                Stay Informed About Your Health
              </h3>
              <p className="text-base md:text-lg text-slate-400 max-w-xl leading-relaxed tracking-wide">
                Get weekly health tips, food safety alerts, and nutrition insights delivered to your inbox
              </p>
            </div>
            <form onSubmit={handleSubscribe} className="flex w-full max-w-lg gap-3">
              <div className="relative flex-1">
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 h-14 border-2 border-slate-500/20 focus:border-teal-500/60 shadow-lg bg-slate-800/40 backdrop-blur-md pl-5 pr-4 text-white placeholder:text-slate-500 text-base rounded-xl transition-all duration-300 focus:shadow-xl focus:shadow-teal-500/10"
                />
              </div>
              <Button 
                type="submit" 
                disabled={subscribed} 
                className="h-14 px-8 bg-gradient-to-r from-teal-600 to-teal-700 text-white shadow-lg hover:shadow-xl hover:shadow-teal-600/25 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed rounded-xl group"
              >
                {subscribed ? (
                  <>
                    <CheckCircle2 className="h-5 w-5 mr-2" />
                    Subscribed!
                  </>
                ) : (
                  <>
                    <Send className="h-5 w-5 mr-2 group-hover:translate-x-1 transition-transform duration-300" />
                    Subscribe
                  </>
                )}
              </Button>
            </form>
          </div>
          <div className="mt-8 flex items-center justify-center xl:justify-end gap-3 text-sm text-slate-500">
            <Shield className="h-4 w-4 text-teal-500/70" />
            <p className="tracking-wide">We respect your privacy and never share your information</p>
          </div>
        </div>
      </div>

      {/* Main Footer Content with Enhanced Spacing */}
      <div className="container relative mx-auto px-4 py-14 md:py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 xl:grid-cols-4">
          {/* Column 1: About */}
          <div className="space-y-8">
            <div className="mb-8 flex items-center space-x-4 group">
              <div className="p-2 bg-gradient-to-br from-teal-600/20 to-teal-700/20 rounded-xl border border-teal-500/30 shadow-lg shadow-teal-600/10 transition-all duration-300 group-hover:scale-105">
                <Logo size="sm" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                Food Safety & Health Hub
              </span>
            </div>
            <p className="text-base text-slate-400 leading-[1.8] tracking-wide">
              A comprehensive platform dedicated to helping patients and health-conscious individuals worldwide make informed dietary decisions for better health outcomes.
            </p>
            <div className="pt-4 p-6 rounded-2xl bg-slate-800/30 border border-slate-600/20 backdrop-blur-sm">
              <div className="flex items-center gap-2 mb-3">
                <Award className="h-5 w-5 text-teal-400" />
                <p className="text-sm font-semibold text-white uppercase tracking-wider">Our Mission</p>
              </div>
              <p className="text-base text-slate-400 leading-[1.8] tracking-wide">
                Empowering individuals with evidence-based nutrition information to manage health conditions and prevent disease through proper diet.
              </p>
            </div>
            <div className="pt-6">
              <p className="text-sm font-semibold text-white mb-5 uppercase tracking-wider flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-teal-400" />
                Follow Us
              </p>
              <div className="flex flex-wrap gap-3">
                <a 
                  href="https://facebook.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-3 rounded-xl bg-slate-700/30 hover:bg-teal-600 text-slate-400 hover:text-white transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-teal-600/30 group"
                  aria-label="Follow us on Facebook"
                >
                  <Facebook className="h-5 w-5" />
                </a>
                <a 
                  href="https://twitter.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-3 rounded-xl bg-slate-700/30 hover:bg-teal-600 text-slate-400 hover:text-white transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-teal-600/30 group"
                  aria-label="Follow us on Twitter"
                >
                  <Twitter className="h-5 w-5" />
                </a>
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-3 rounded-xl bg-slate-700/30 hover:bg-teal-600 text-slate-400 hover:text-white transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-teal-600/30 group"
                  aria-label="Follow us on Instagram"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a 
                  href="https://linkedin.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-3 rounded-xl bg-slate-700/30 hover:bg-teal-600 text-slate-400 hover:text-white transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-teal-600/30 group"
                  aria-label="Follow us on LinkedIn"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
                <a 
                  href="https://youtube.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-3 rounded-xl bg-slate-700/30 hover:bg-teal-600 text-slate-400 hover:text-white transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-teal-600/30 group"
                  aria-label="Follow us on YouTube"
                >
                  <Youtube className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="mb-8 text-lg font-bold uppercase tracking-wider text-white flex items-center gap-3">
              <div className="h-1.5 w-10 bg-gradient-to-r from-teal-500 to-teal-600 rounded-full"></div>
              Quick Links
            </h3>
            <ul className="space-y-1">
              <li>
                <Link to="/" className="group">
                  <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-teal-400 hover:bg-teal-600/10 transition-all duration-300 hover:translate-x-2 py-3 h-auto min-h-[44px]">
                    <span className="mr-3 text-teal-500 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">â†’</span>
                    <span className="tracking-wide leading-[1.8]">Home</span>
                  </Button>
                </Link>
              </li>
              <li>
                <Link to="/health-conditions" className="group">
                  <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-teal-400 hover:bg-teal-600/10 transition-all duration-300 hover:translate-x-2 py-3 h-auto min-h-[44px]">
                    <span className="mr-3 text-teal-500 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">â†’</span>
                    <span className="tracking-wide leading-[1.8]">Health Conditions A-Z</span>
                  </Button>
                </Link>
              </li>
              <li>
                <Link to="/food-allergies" className="group">
                  <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-teal-400 hover:bg-teal-600/10 transition-all duration-300 hover:translate-x-2 py-3 h-auto min-h-[44px]">
                    <span className="mr-3 text-teal-500 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">â†’</span>
                    <span className="tracking-wide leading-[1.8]">Food Allergies Database</span>
                  </Button>
                </Link>
              </li>
              <li>
                <Link to="/calculators" className="group">
                  <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-teal-400 hover:bg-teal-600/10 transition-all duration-300 hover:translate-x-2 py-3 h-auto min-h-[44px]">
                    <span className="mr-3 text-teal-500 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">â†’</span>
                    <span className="tracking-wide leading-[1.8]">Nutrition Calculators</span>
                  </Button>
                </Link>
              </li>
              <li>
                <Link to="/questionnaire" className="group">
                  <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-teal-400 hover:bg-teal-600/10 transition-all duration-300 hover:translate-x-2 py-3 h-auto min-h-[44px]">
                    <span className="mr-3 text-teal-500 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">â†’</span>
                    <span className="tracking-wide leading-[1.8]">Health Questionnaire</span>
                  </Button>
                </Link>
              </li>
              <li>
                <Link to="/resources" className="group">
                  <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-teal-400 hover:bg-teal-600/10 transition-all duration-300 hover:translate-x-2 py-3 h-auto min-h-[44px]">
                    <span className="mr-3 text-teal-500 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">â†’</span>
                    <span className="tracking-wide leading-[1.8]">Educational Resources</span>
                  </Button>
                </Link>
              </li>
              <li>
                <Link to="/game" className="group">
                  <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-teal-400 hover:bg-teal-600/10 transition-all duration-300 hover:translate-x-2 py-3 h-auto min-h-[44px]">
                    <span className="mr-3 text-teal-500 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">â†’</span>
                    <span className="tracking-wide leading-[1.8]">Nutri-Match Game</span>
                  </Button>
                </Link>
              </li>
              <li>
                <Link to="/about" className="group">
                  <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-teal-400 hover:bg-teal-600/10 transition-all duration-300 hover:translate-x-2 py-3 h-auto min-h-[44px]">
                    <span className="mr-3 text-teal-500 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">â†’</span>
                    <span className="tracking-wide leading-[1.8]">About Us</span>
                  </Button>
                </Link>
              </li>
              <li>
                <Link to="/contact" className="group">
                  <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-teal-400 hover:bg-teal-600/10 transition-all duration-300 hover:translate-x-2 py-3 h-auto min-h-[44px]">
                    <span className="mr-3 text-teal-500 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">â†’</span>
                    <span className="tracking-wide leading-[1.8]">FAQs</span>
                  </Button>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Resources & Support */}
          <div>
            <h3 className="mb-8 text-lg font-bold uppercase tracking-wider text-white flex items-center gap-3">
              <div className="h-1.5 w-10 bg-gradient-to-r from-teal-500 to-teal-600 rounded-full"></div>
              Resources & Support
            </h3>
            <ul className="space-y-1">
              <li>
                <Link to="/resources" className="group">
                  <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-teal-400 hover:bg-teal-600/10 transition-all duration-300 hover:translate-x-2 py-3 h-auto min-h-[44px]">
                    <span className="mr-3 text-teal-500 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">â†’</span>
                    <span className="tracking-wide leading-[1.8]">Download Resources</span>
                  </Button>
                </Link>
              </li>
              <li>
                <Link to="/support-groups" className="group">
                  <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-teal-400 hover:bg-teal-600/10 transition-all duration-300 hover:translate-x-2 py-3 h-auto min-h-[44px]">
                    <span className="mr-3 text-teal-500 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">â†’</span>
                    <span className="tracking-wide leading-[1.8]">Patient Support Groups</span>
                  </Button>
                </Link>
              </li>
              <li>
                <Link to="/healthcare-portal" className="group">
                  <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-teal-400 hover:bg-teal-600/10 transition-all duration-300 hover:translate-x-2 py-3 h-auto min-h-[44px]">
                    <span className="mr-3 text-teal-500 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">â†’</span>
                    <span className="tracking-wide leading-[1.8]">Healthcare Professional Portal</span>
                  </Button>
                </Link>
              </li>
              <li>
                <Link to="/research" className="group">
                  <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-teal-400 hover:bg-teal-600/10 transition-all duration-300 hover:translate-x-2 py-3 h-auto min-h-[44px]">
                    <span className="mr-3 text-teal-500 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">â†’</span>
                    <span className="tracking-wide leading-[1.8]">Research and Studies</span>
                  </Button>
                </Link>
              </li>
              <li>
                <Link to="/nutrition-guidelines" className="group">
                  <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-teal-400 hover:bg-teal-600/10 transition-all duration-300 hover:translate-x-2 py-3 h-auto min-h-[44px]">
                    <span className="mr-3 text-teal-500 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">â†’</span>
                    <span className="tracking-wide leading-[1.8]">Nutrition Guidelines</span>
                  </Button>
                </Link>
              </li>
              <li>
                <Link to="/food-safety-standards" className="group">
                  <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-teal-400 hover:bg-teal-600/10 transition-all duration-300 hover:translate-x-2 py-3 h-auto min-h-[44px]">
                    <span className="mr-3 text-teal-500 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">â†’</span>
                    <span className="tracking-wide leading-[1.8]">Food Safety Standards</span>
                  </Button>
                </Link>
              </li>
              <li>
                <Link to="/accessibility" className="group">
                  <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-teal-400 hover:bg-teal-600/10 transition-all duration-300 hover:translate-x-2 py-3 h-auto min-h-[44px]">
                    <span className="mr-3 text-teal-500 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">â†’</span>
                    <span className="tracking-wide leading-[1.8]">Accessibility Statement</span>
                  </Button>
                </Link>
              </li>
              <li>
                <Link to="/about#languages" className="group">
                  <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-teal-400 hover:bg-teal-600/10 transition-all duration-300 hover:translate-x-2 py-3 h-auto min-h-[44px]">
                    <span className="mr-3 text-teal-500 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">â†’</span>
                    <span className="tracking-wide leading-[1.8]">Language Options</span>
                  </Button>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Legal */}
          <div>
            <h3 className="mb-8 text-lg font-bold uppercase tracking-wider text-white flex items-center gap-3">
              <div className="h-1.5 w-10 bg-gradient-to-r from-teal-500 to-teal-600 rounded-full"></div>
              Contact & Legal
            </h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-4 p-5 rounded-2xl bg-slate-800/30 hover:bg-slate-700/30 transition-all duration-300 hover:shadow-lg border border-slate-600/20 group">
                <Mail className="h-6 w-6 mt-0.5 text-teal-400 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                <div>
                  <p className="font-semibold mb-2 text-white text-base">Email</p>
                  <a href="mailto:support@foodsafetyhub.com" className="text-slate-400 hover:text-teal-400 transition-colors duration-300 text-base tracking-wide leading-relaxed block">
                    support@foodsafetyhub.com
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-4 p-5 rounded-2xl bg-slate-800/30 hover:bg-slate-700/30 transition-all duration-300 hover:shadow-lg border border-slate-600/20 group">
                <Phone className="h-6 w-6 mt-0.5 text-teal-400 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                <div>
                  <p className="font-semibold mb-2 text-white text-base">Phone</p>
                  <p className="text-slate-400 text-base tracking-wide leading-relaxed">India: +91-XXXX-XXXXXX</p>
                  <p className="text-slate-400 text-base tracking-wide leading-relaxed">International: +1-XXX-XXX-XXXX</p>
                </div>
              </div>
              <div className="flex items-start space-x-4 p-5 rounded-2xl bg-red-900/15 hover:bg-red-900/25 transition-all duration-300 hover:shadow-lg border border-red-700/20 group">
                <Phone className="h-6 w-6 mt-0.5 text-red-400 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                <div>
                  <p className="font-semibold text-red-400 mb-2 text-base">Emergency Helpline</p>
                  <Link to="/emergency" className="text-red-400 hover:text-red-300 transition-colors duration-300 font-semibold text-base tracking-wide flex items-center gap-2 group-hover:translate-x-1">
                    Available 24/7 
                    <span className="transition-transform duration-300">â†’</span>
                  </Link>
                </div>
              </div>
              <div className="flex items-start space-x-4 p-5 rounded-2xl bg-slate-800/30 hover:bg-slate-700/30 transition-all duration-300 hover:shadow-lg border border-slate-600/20 group">
                <MapPin className="h-6 w-6 mt-0.5 text-teal-400 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                <div>
                  <p className="font-semibold mb-2 text-white text-base">Office Address</p>
                  <p className="text-slate-400 text-base leading-[1.8] tracking-wide">
                    123 Health Street, Medical District<br />
                    Mumbai, Maharashtra 400001, India
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-8 pt-8 border-t border-slate-600/20 space-y-1">
              <div className="flex items-center gap-2 mb-5">
                <Shield className="h-5 w-5 text-teal-400" />
                <p className="text-sm font-semibold text-white uppercase tracking-wider">Legal</p>
              </div>
              <Link to="/contact" className="group">
                <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-teal-400 hover:bg-teal-600/10 transition-all duration-300 hover:translate-x-2 py-3 h-auto min-h-[44px]">
                  <span className="mr-3 text-teal-500 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">â†’</span>
                  <span className="tracking-wide leading-[1.8]">Contact Us</span>
                </Button>
              </Link>
              <Link to="/about#privacy" className="group">
                <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-teal-400 hover:bg-teal-600/10 transition-all duration-300 hover:translate-x-2 py-3 h-auto min-h-[44px]">
                  <span className="mr-3 text-teal-500 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">â†’</span>
                  <span className="tracking-wide leading-[1.8]">Privacy Policy</span>
                </Button>
              </Link>
              <Link to="/about#terms" className="group">
                <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-teal-400 hover:bg-teal-600/10 transition-all duration-300 hover:translate-x-2 py-3 h-auto min-h-[44px]">
                  <span className="mr-3 text-teal-500 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">â†’</span>
                  <span className="tracking-wide leading-[1.8]">Terms of Service</span>
                </Button>
              </Link>
              <Link to="/about#cookies" className="group">
                <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-teal-400 hover:bg-teal-600/10 transition-all duration-300 hover:translate-x-2 py-3 h-auto min-h-[44px]">
                  <span className="mr-3 text-teal-500 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">â†’</span>
                  <span className="tracking-wide leading-[1.8]">Cookie Policy</span>
                </Button>
              </Link>
              <Link to="/about#disclaimer" className="group">
                <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-teal-400 hover:bg-teal-600/10 transition-all duration-300 hover:translate-x-2 py-3 h-auto min-h-[44px]">
                  <span className="mr-3 text-teal-500 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">â†’</span>
                  <span className="tracking-wide leading-[1.8]">Medical Disclaimer</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Minimal Divider */}
      <div className="relative h-px bg-gradient-to-r from-transparent via-slate-600/30 to-transparent"></div>

      {/* Bottom Bar */}
      <div className="bg-slate-900/60 backdrop-blur-md">
        <div className="container mx-auto px-4 py-8 md:py-10">
          <div className="flex flex-col items-center justify-between gap-8 text-base xl:flex-row">
            <p className="text-center text-slate-400 xl:text-left font-medium flex items-center gap-3">
              <Heart className="h-5 w-5 text-teal-500" />
              Â© 2026 Food Safety & Health Hub. All rights reserved.
            </p>
            <div className="text-center text-sm text-slate-500 max-w-3xl leading-relaxed bg-slate-800/30 backdrop-blur-sm p-5 rounded-2xl border border-slate-600/20">
              <div className="flex items-start gap-3">
                <Shield className="h-5 w-5 text-teal-500/70 flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-300">Medical Disclaimer:</strong> <span className="tracking-wide">This website provides general information only and is not a substitute for professional medical advice. Always consult your healthcare provider for personalized guidance.</span>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
              <span className="flex items-center gap-2 bg-emerald-900/20 px-5 py-3 rounded-full border border-emerald-700/20 hover:border-emerald-600/40 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-900/20 group">
                <span className="inline-block h-2 w-2 rounded-full bg-emerald-500"></span>
                <Award className="h-4 w-4 text-emerald-500 group-hover:scale-110 transition-transform duration-300" />
                <span className="font-semibold text-emerald-400 tracking-wide">ISO Certified</span>
              </span>
              <span className="flex items-center gap-2 bg-emerald-900/20 px-5 py-3 rounded-full border border-emerald-700/20 hover:border-emerald-600/40 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-900/20 group">
                <span className="inline-block h-2 w-2 rounded-full bg-emerald-500"></span>
                <CheckCircle2 className="h-4 w-4 text-emerald-500 group-hover:scale-110 transition-transform duration-300" />
                <span className="font-semibold text-emerald-400 tracking-wide">WCAG 2.1 AA</span>
              </span>
              <span className="flex items-center gap-2 bg-emerald-900/20 px-5 py-3 rounded-full border border-emerald-700/20 hover:border-emerald-600/40 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-900/20 group">
                <span className="inline-block h-2 w-2 rounded-full bg-emerald-500"></span>
                <Shield className="h-4 w-4 text-emerald-500 group-hover:scale-110 transition-transform duration-300" />
                <span className="font-semibold text-emerald-400 tracking-wide">GDPR Compliant</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}


