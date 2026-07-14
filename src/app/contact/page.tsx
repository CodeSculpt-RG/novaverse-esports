"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Mail, MessageCircle, Send } from "lucide-react";

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    const formData = new FormData(e.currentTarget);
    try {
      const response = await fetch("https://formspree.io/f/mojzgzjy", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" }
      });
      if (response.ok) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <main className="flex-grow bg-[#050806] text-white selection:bg-[#9DFF3F] selection:text-white font-sans min-h-screen flex flex-col">
      <Navbar />

      <div className="flex-grow pt-32 pb-24">
        {/* Page Header Section */}
        <div className="flex flex-col items-center text-center mb-16 px-6">
          <span className="text-[#9DFF3F] text-sm font-bold uppercase tracking-[0.2em]">GET IN TOUCH</span>
          <h1 className="text-white text-4xl md:text-5xl font-bold mt-2">Contact Us</h1>
          <p className="text-gray-400 text-base mt-4 max-w-lg mx-auto">
            Have a question or want to work with us? We'd love to hear from you.
          </p>
        </div>

        {/* Main Grid Layout */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 px-6">
          
          {/* Left Column: Form */}
          <div>
            <h2 className="text-white text-2xl font-bold mb-6">Send Us a Message</h2>
            {status === "success" ? (
              <div className="bg-[#111315] border border-[#9DFF3F]/30 rounded-xl p-8 flex flex-col items-center justify-center text-center mt-2">
                <div className="w-16 h-16 bg-[#9DFF3F]/20 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-[#9DFF3F]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Message Sent Successfully!</h3>
                <p className="text-gray-400 mb-6">Thank you for reaching out. We'll get back to you shortly.</p>
                <button onClick={() => setStatus("idle")} className="bg-white/10 hover:bg-white/20 text-white font-semibold py-2 px-6 rounded-lg transition-colors">
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div>
                  <label htmlFor="name" className="text-sm text-gray-300 mb-1 block font-medium">Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    required 
                    className="w-full bg-[#111315] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#9DFF3F] focus:ring-1 focus:ring-[#9DFF3F] transition-all" 
                    placeholder="Your Name" 
                  />
                </div>
                <div>
                  <label htmlFor="email" className="text-sm text-gray-300 mb-1 block font-medium">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    required 
                    className="w-full bg-[#111315] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#9DFF3F] focus:ring-1 focus:ring-[#9DFF3F] transition-all" 
                    placeholder="your@email.com" 
                  />
                </div>
                <div>
                  <label htmlFor="message" className="text-sm text-gray-300 mb-1 block font-medium">Message</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    required 
                    rows={5} 
                    className="w-full bg-[#111315] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#9DFF3F] focus:ring-1 focus:ring-[#9DFF3F] transition-all resize-none" 
                    placeholder="How can we help?"
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  disabled={status === "submitting"}
                  className="w-full bg-[#9DFF3F] text-black font-bold rounded-lg py-3 flex items-center justify-center gap-2 hover:bg-[#8AE537] transition-colors mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span>{status === "submitting" ? "Sending..." : "Send Message"}</span>
                  {status !== "submitting" && <Send size={18} />}
                </button>
                {status === "error" && (
                  <p className="text-red-500 text-sm mt-2 text-center">Something went wrong. Please try again.</p>
                )}
              </form>
            )}
          </div>

          {/* Right Column: Contact Information Cards */}
          <div>
            <h2 className="text-white text-2xl font-bold mb-6">Contact Information</h2>
            <div className="flex flex-col gap-4">
              
              {/* Email Card */}
              <div className="bg-[#111315] border border-white/10 rounded-xl p-5 flex items-center gap-4">
                <div className="bg-[#9DFF3F]/10 rounded-lg p-3 flex-shrink-0">
                  <Mail className="text-[#9DFF3F] w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider font-bold mb-1">EMAIL</p>
                  <p className="text-white font-bold text-sm md:text-base">contact@novaverseesports.in</p>
                </div>
              </div>

              {/* WhatsApp Card */}
              <div className="bg-[#111315] border border-white/10 rounded-xl p-5 flex items-center gap-4">
                <div className="bg-[#9DFF3F]/10 rounded-lg p-3 flex-shrink-0">
                  <MessageCircle className="text-[#9DFF3F] w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider font-bold mb-1">WHATSAPP</p>
                  <p className="text-white font-bold text-sm md:text-base">+91 9569196327</p>
                </div>
              </div>

              {/* Instagram Card */}
              <div className="bg-[#111315] border border-white/10 rounded-xl p-5 flex items-center gap-4">
                <div className="bg-[#9DFF3F]/10 rounded-lg p-3 flex-shrink-0 flex items-center justify-center w-12 h-12">
                  <InstagramIcon className="text-[#9DFF3F] w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider font-bold mb-1">INSTAGRAM</p>
                  <p className="text-white font-bold text-sm md:text-base">@novaverseesports.in</p>
                </div>
              </div>

              {/* Brand Footer Card */}
              <div className="bg-[#111315] border border-white/10 rounded-xl p-5 flex flex-col items-start gap-2 mt-4">
                <div className="flex items-center gap-3 mb-1">
                  <div 
                    className="w-6 h-6 bg-[#9DFF3F]"
                    style={{
                      maskImage: 'url(/novaverse-logo.png)',
                      maskSize: 'contain',
                      maskRepeat: 'no-repeat',
                      maskPosition: 'center',
                      WebkitMaskImage: 'url(/novaverse-logo.png)',
                      WebkitMaskSize: 'contain',
                      WebkitMaskRepeat: 'no-repeat',
                      WebkitMaskPosition: 'center',
                    }}
                    aria-label="NovaVerse"
                    role="img"
                  />
                  <span className="text-white font-bold text-lg tracking-tight uppercase">NOVAVERSE ESPORTS</span>
                </div>
                <p className="text-sm text-gray-400 leading-relaxed">
                  NovaVerse Esports — building the future of grassroots and premium esports experiences.
                </p>
              </div>

            </div>
          </div>
          
        </div>
      </div>

      <Footer />
    </main>
  );
}
