import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { STUDIO_INFO } from '../data/seedData';

export type ActiveSection = 'showcase' | 'builder' | 'admin';

interface NavbarProps {
  activeView: ActiveSection;
  onNavigateView: (view: ActiveSection, anchorId?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeView, onNavigateView }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (view: ActiveSection, anchorId?: string) => {
    setMobileOpen(false);
    onNavigateView(view, anchorId);
  };

  return (
    <header className="no-print sticky top-0 z-40 bg-[#FAF6EF]/92 backdrop-blur-md border-b border-[#E5DACB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('showcase', 'top')}
          className="font-editorial text-2xl font-semibold tracking-tight text-[#1F1A17] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#8B6B4A] rounded"
        >
          {STUDIO_INFO.name}
        </button>

        {/* Zone 2: Concise Single-Line Nav Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5E5248]">
          <button
            type="button"
            onClick={() => handleNavClick('showcase', 'category-packages')}
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#1F1A17] cursor-pointer py-1 ${
              activeView === 'showcase' ? 'text-[#1F1A17] border-b border-[#8B6B4A]' : ''
            }`}
          >
            Packages &amp; Portraits
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('showcase', 'camera-drone')}
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#1F1A17] cursor-pointer py-1"
          >
            Camera &amp; Drone
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('builder', 'quotation-builder')}
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#1F1A17] cursor-pointer py-1 ${
              activeView === 'builder' ? 'text-[#1F1A17] border-b border-[#8B6B4A]' : ''
            }`}
          >
            Quotation Builder
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('admin', 'studio-admin')}
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#1F1A17] cursor-pointer py-1 ${
              activeView === 'admin' ? 'text-[#1F1A17] border-b border-[#8B6B4A]' : ''
            }`}
          >
            Studio Admin
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('showcase', 'studio-contact')}
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#1F1A17] cursor-pointer py-1"
          >
            Contact
          </button>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('builder', 'quotation-builder')}
            className="inline-flex items-center justify-center px-3 sm:px-4 py-2 text-xs font-semibold tracking-wide text-[#FFFDF9] bg-[#1F1A17] hover:bg-[#3A312B] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#8B6B4A]"
          >
            <span className="sm:hidden">Quote</span>
            <span className="hidden sm:inline">Create Quotation</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E5DACB] text-[#1F1A17] hover:bg-[#F3ECE0] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E5DACB] bg-[#FAF6EF] px-4 py-4 space-y-2">
          <button
            type="button"
            onClick={() => handleNavClick('showcase', 'category-packages')}
            className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#1F1A17] hover:bg-[#F3ECE0]"
          >
            Event Packages &amp; Portraits
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('showcase', 'camera-drone')}
            className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#1F1A17] hover:bg-[#F3ECE0]"
          >
            Camera &amp; Drone
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('builder', 'quotation-builder')}
            className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#1F1A17] hover:bg-[#F3ECE0]"
          >
            Quotation Builder
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('admin', 'studio-admin')}
            className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#1F1A17] hover:bg-[#F3ECE0]"
          >
            Studio Admin
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('showcase', 'studio-contact')}
            className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#1F1A17] hover:bg-[#F3ECE0]"
          >
            Contact ({STUDIO_INFO.contact})
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('builder', 'quotation-builder')}
            className="w-full mt-2 px-4 py-3 text-sm font-semibold text-[#FFFDF9] bg-[#8B6B4A] hover:bg-[#705437] rounded-lg"
          >
            Create Quotation
          </button>
        </div>
      )}
    </header>
  );
};
