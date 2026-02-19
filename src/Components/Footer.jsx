import React from 'react';


const Footer = () => {
    return (
        <footer className="bg-linear-to-r from-[#041c33] to-[#021425] text-white">
  {/* Top section */}
  <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between">
    
    {/* Left: Logo */}
    <div className="flex items-center gap-2">
      <img
        src="/logo.png"   // 🔴 replace with your actual logo path
        alt="Hero Logo"
        className="w-8 h-8"
      />
      <span className="text-lg font-semibold tracking-wide">HERO.IO</span>
    </div>

    {/* Right: Social Links */}
    <div className="flex flex-col items-center md:items-end gap-2 mt-4 md:mt-0">
      <p className="text-sm font-medium">Social Links</p>
      <div className="flex gap-3">
        {/* X / Twitter */}
        <a className="hover:text-purple-400 transition">
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M18.244 2.25h3.308l-7.227 8.26L22.5 21.75h-6.428l-5.035-6.584L5.28 21.75H1.97l7.73-8.835L1.5 2.25h6.593l4.55 5.993 5.6-5.993z" />
          </svg>
        </a>

        {/* LinkedIn */}
        <a className="hover:text-purple-400 transition">
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM.5 8h4V24h-4V8zm7.5 0h3.8v2.2h.1c.5-1 1.8-2.2 3.7-2.2 4 0 4.7 2.6 4.7 6V24h-4v-7c0-1.7 0-4-2.5-4s-2.9 1.9-2.9 3.9V24h-4V8z"/>
          </svg>
        </a>

        {/* Facebook */}
        <a className="hover:text-purple-400 transition">
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M22.675 0h-21.35C.6 0 0 .6 0 1.326v21.348C0 23.4.6 24 1.326 24h11.49v-9.294H9.692V11.01h3.124V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.696h-3.12V24h6.116C23.4 24 24 23.4 24 22.674V1.326C24 .6 23.4 0 22.675 0z"/>
          </svg>
        </a>
      </div>
    </div>
  </div>

  {/* Divider */}
  <div className="border-t border-white/20"></div>

  {/* Bottom copyright */}
  <div className="text-center py-4 text-sm text-white/80">
    Copyright © 2025 - All right reserved
  </div>
</footer>

    );
};

export default Footer;