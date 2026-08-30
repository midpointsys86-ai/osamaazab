import React, { useState } from 'react';
import { useCMS } from '../context/CMSContext';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageSquare, Clock, CheckCircle2, Sparkles } from 'lucide-react';
import { SocialLinks } from './SocialLinks';

export const ContactSection: React.FC = () => {
  const { data } = useCMS();
  const { contact } = data;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    enquiryType: 'Player Representation',
    clubOrAgency: '',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const whatsappHref = `https://wa.me/${contact.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    `Hello Osama, I would like to discuss football representation and career opportunities.`
  )}`;

  return (
    <section id="contact" className="relative py-24 sm:py-32 bg-[#06080b] border-t border-[#141a24] overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-gradient-to-br from-[#d4af37]/10 via-[#10b981]/5 to-transparent rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-6 h-[2px] bg-[#d4af37]" />
            <span className="text-xs font-mono tracking-[0.3em] uppercase text-[#d4af37]">
              CONFIDENTIAL ENQUIRIES & REPRESENTATION
            </span>
            <span className="w-6 h-[2px] bg-[#d4af37]" />
          </div>
          <h2 className="font-heading font-extrabold text-4xl sm:text-6xl lg:text-7xl text-white tracking-tight uppercase mb-4">
            LET'S MAKE<br />THE NEXT MOVE.
          </h2>
          <p className="text-base sm:text-lg text-[#cbd5e1] max-w-xl mx-auto">
            For player representation, career opportunities, transfer discussions and professional enquiries.
          </p>
        </div>

        {/* Two Columns: Left Contact Channels + Right Interactive Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Channels & Office Info */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Direct Channel Cards */}
            <div className="bg-[#0b0e14] border border-[#1d2633] p-6 sm:p-8 rounded-sm space-y-6">
              <h3 className="font-heading font-bold text-lg text-white uppercase tracking-wide pb-4 border-b border-[#161d27]">
                DIRECT ADVISORY CHANNELS
              </h3>

              <div className="space-y-4">
                {/* WhatsApp */}
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-sm bg-[#10151f] border border-[#1e2837] hover:border-[#10b981] transition-all group"
                >
                  <div className="w-10 h-10 rounded-sm bg-[#10241b] border border-[#1b4332] flex items-center justify-center text-[#10b981] group-hover:scale-105 transition-transform">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono tracking-widest text-[#9ca3af] uppercase block">
                      DIRECT WHATSAPP
                    </span>
                    <span className="font-bold text-sm text-white group-hover:text-[#10b981] transition-colors">
                      {contact.whatsapp}
                    </span>
                  </div>
                </a>

                {/* Email */}
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-center gap-4 p-4 rounded-sm bg-[#10151f] border border-[#1e2837] hover:border-[#d4af37] transition-all group"
                >
                  <div className="w-10 h-10 rounded-sm bg-[#221c0f] border border-[#433516] flex items-center justify-center text-[#d4af37] group-hover:scale-105 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono tracking-widest text-[#9ca3af] uppercase block">
                      OFFICIAL ENQUIRIES
                    </span>
                    <span className="font-bold text-sm text-white group-hover:text-[#d4af37] transition-colors">
                      {contact.email}
                    </span>
                  </div>
                </a>

                {/* Phone */}
                <div className="flex items-center gap-4 p-4 rounded-sm bg-[#10151f] border border-[#1e2837]">
                  <div className="w-10 h-10 rounded-sm bg-[#141a24] border border-[#232f3f] flex items-center justify-center text-[#9ca3af]">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono tracking-widest text-[#9ca3af] uppercase block">
                      DIRECT PHONE
                    </span>
                    <span className="font-bold text-sm text-white">
                      {contact.phone}
                    </span>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center gap-4 p-4 rounded-sm bg-[#10151f] border border-[#1e2837]">
                  <div className="w-10 h-10 rounded-sm bg-[#141a24] border border-[#232f3f] flex items-center justify-center text-[#9ca3af]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono tracking-widest text-[#9ca3af] uppercase block">
                      LOCATION
                    </span>
                    <span className="font-bold text-sm text-white">
                      {contact.location}
                    </span>
                  </div>
                </div>
              </div>

              {/* Office & Hours */}
              <div className="pt-4 border-t border-[#161d27] flex items-center justify-between text-xs text-[#9ca3af]">
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-[#d4af37]" />
                  <span>{contact.officeHours}</span>
                </div>
                <span className="text-[#10b981] font-mono">CONFIDENTIAL</span>
              </div>
            </div>

            {/* Official Social Media Channels */}
            <div className="bg-[#0b0e14] border border-[#1d2633] p-6 rounded-sm space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-[#d4af37] uppercase tracking-widest font-bold">
                <Sparkles className="w-4 h-4" />
                <span>OFFICIAL SOCIAL MEDIA CHANNELS</span>
              </div>
              <p className="text-xs text-[#9ca3af]">
                Follow Osama Azab on official platforms for verified transfer announcements, match insights, and media:
              </p>
              <SocialLinks variant="hero" />
            </div>

          </div>

          {/* Right Column: Confidential Enquiry Form */}
          <div className="lg:col-span-7 bg-[#0b0e14] border border-[#1d2633] p-6 sm:p-10 rounded-sm">
            {isSubmitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#10241b] border border-[#1b4332] flex items-center justify-center text-[#10b981] mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-heading font-extrabold text-2xl text-white uppercase">
                  ENQUIRY RECEIVED
                </h3>
                <p className="text-sm text-[#cbd5e1] max-w-md mx-auto">
                  Thank you for reaching out. Your enquiry has been submitted confidentially. Osama Azab and the management team will respond promptly.
                </p>
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({
                      name: '',
                      email: '',
                      phone: '',
                      enquiryType: 'Player Representation',
                      clubOrAgency: '',
                      message: '',
                    });
                  }}
                  className="mt-6 px-6 py-2.5 bg-[#141b25] border border-[#273548] text-xs font-bold uppercase tracking-widest text-white hover:border-[#d4af37] transition-colors cursor-pointer"
                >
                  SEND ANOTHER MESSAGE
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h3 className="font-heading font-bold text-xl text-white uppercase tracking-wide mb-1">
                    START THE CONVERSATION
                  </h3>
                  <p className="text-xs text-[#9ca3af]">
                    Please provide relevant details regarding player representation or transfer inquiries.
                  </p>
                </div>

                {/* Enquiry Type Selector */}
                <div>
                  <label className="block text-[10px] font-mono tracking-widest text-[#9ca3af] uppercase mb-2">
                    ENQUIRY TYPE *
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {[
                      'Player Representation',
                      'Transfer Discussion',
                      'Club Placement',
                      'Contract Advisory',
                      'Scouting Dossier',
                      'Media & Commercial',
                    ].map((type) => (
                      <button
                        type="button"
                        key={type}
                        onClick={() => setFormData({ ...formData, enquiryType: type })}
                        className={`p-2.5 rounded-sm text-xs font-semibold text-left border transition-all cursor-pointer ${
                          formData.enquiryType === type
                            ? 'bg-[#18202c] border-[#d4af37] text-[#d4af37]'
                            : 'bg-[#10141c] border-[#1f2735] text-[#9ca3af] hover:text-white'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name & Email Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono tracking-widest text-[#9ca3af] uppercase mb-2">
                      YOUR NAME *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Karim El-Sayed"
                      className="w-full px-4 py-3 bg-[#10141c] border border-[#1f2735] focus:border-[#d4af37] text-white text-sm rounded-sm focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono tracking-widest text-[#9ca3af] uppercase mb-2">
                      EMAIL ADDRESS *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. karim@footballclub.com"
                      className="w-full px-4 py-3 bg-[#10141c] border border-[#1f2735] focus:border-[#d4af37] text-white text-sm rounded-sm focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Phone & Club/Entity */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono tracking-widest text-[#9ca3af] uppercase mb-2">
                      PHONE / WHATSAPP
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+20 1..."
                      className="w-full px-4 py-3 bg-[#10141c] border border-[#1f2735] focus:border-[#d4af37] text-white text-sm rounded-sm focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono tracking-widest text-[#9ca3af] uppercase mb-2">
                      CLUB / AGENCY / ORGANIZATION
                    </label>
                    <input
                      type="text"
                      value={formData.clubOrAgency}
                      onChange={(e) => setFormData({ ...formData, clubOrAgency: e.target.value })}
                      placeholder="e.g. Professional Club / Independent"
                      className="w-full px-4 py-3 bg-[#10141c] border border-[#1f2735] focus:border-[#d4af37] text-white text-sm rounded-sm focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-[10px] font-mono tracking-widest text-[#9ca3af] uppercase mb-2">
                    MESSAGE / PROPOSAL DETAILS *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Provide details about the player profile, prospective transfer window, or representation requirements..."
                    className="w-full px-4 py-3 bg-[#10141c] border border-[#1f2735] focus:border-[#d4af37] text-white text-sm rounded-sm focus:outline-none transition-colors resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  id="contact-submit-btn"
                  className="w-full py-4 rounded-sm text-xs font-extrabold tracking-widest uppercase bg-gradient-to-r from-[#d4af37] via-[#e5c250] to-[#c5a059] text-black hover:brightness-110 transition-all flex items-center justify-center gap-2 shadow-[0_4px_25px_rgba(212,175,55,0.3)] cursor-pointer"
                >
                  <span>SUBMIT CONFIDENTIAL ENQUIRY</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
