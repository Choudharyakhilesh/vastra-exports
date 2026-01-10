"use client";

import Link from "next/link";
import { Facebook, Instagram, Twitter, Phone, Mail, MapPin, Circle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function VKFooter() {
  return (
    <footer className="w-full bg-white pt-0">
      <div className="mx-auto max-w-[1400px] px-4">
        {/* Soothing Background Box */}
        <div className="bg-[#F8FAF8] rounded-[3rem] p-10 md:p-16 border border-stone-100 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-24">
            {/* 1. Company Info (Restored Details) */}
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center mb-6">
                {/* <img src="/vk-logo.svg" alt="VASTRA Logo" className="h-10 w-auto mr-3" /> */}
                <span className="text-2xl font-serif tracking-widest text-primary">VASTRA</span>
              </div>
              <p className="text-[#4A6358] text-sm leading-relaxed font-light mb-6">
                Premium handcrafted fashion designed for elegance and modern simplicity. Your
                trusted partner for luxury clothing & timeless style.
              </p>
              {/* Socials Icons (Restored) */}
              <div className="flex space-x-3">
                {[Facebook, Instagram, Twitter].map((Icon, i) => (
                  <button
                    key={i}
                    className="w-9 h-9 flex items-center justify-center rounded-full bg-white border border-stone-100 text-[#1B4332] hover:bg-[#1B4332] hover:text-white transition-all shadow-sm"
                  >
                    <Icon size={16} />
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Quick Links (Restored Links) */}
            <div>
              <div className="flex items-center gap-2 mb-8">
                <Circle className="w-2 h-2 fill-[#1B4332] text-[#1B4332]" />
                <h3 className="text-[#1B4332] font-semibold text-lg">Quick Links</h3>
              </div>
              <ul className="space-y-3">
                {[
                  ["Home", "/"],
                  ["All Products", "/all-products"],
                  ["About Us", "/about-us"],
                  ["Contact", "/contact-us"],
                ].map(([label, href]) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-[#4A6358] hover:text-[#1B4332] transition-colors text-sm font-light"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* 3. Contact Info (Restored Asli Details) */}
            <div>
              <div className="flex items-center gap-2 mb-8">
                <Circle className="w-2 h-2 fill-[#1B4332] text-[#1B4332]" />
                <h3 className="text-[#1B4332] font-semibold text-lg">Contact Us</h3>
              </div>
              <div className="space-y-4">
                <div className="flex items-center space-x-3 text-[#4A6358]">
                  <Phone size={14} className="text-[#1B4332]" />
                  <span className="text-sm">+91 98765 43210</span>
                </div>
                <div className="flex items-center space-x-3 text-[#4A6358]">
                  <Mail size={14} className="text-[#1B4332]" />
                  <span className="text-sm">info@vastra.com</span>
                </div>
                <div className="flex items-center space-x-3 text-[#4A6358]">
                  <MapPin size={14} className="text-[#1B4332]" />
                  <span className="text-sm">Jaipur, India</span>
                </div>
              </div>
            </div>

            {/* 4. Newsletter (Added for Attraction) */}
            <div>
              <div className="flex items-center gap-2 mb-8">
                <Circle className="w-2 h-2 fill-[#1B4332] text-[#1B4332]" />
                <h3 className="text-[#1B4332] font-semibold text-lg">Stay Updated</h3>
              </div>
              <p className="text-[#4A6358] text-xs mb-4 font-light">
                Join our list for exclusive bulk offers.
              </p>
              <div className="flex gap-2">
                <input
                  placeholder="Email"
                  className="bg-white border-none rounded-xl px-4 py-2 text-xs w-full focus:ring-1 focus:ring-stone-200 outline-none"
                />
                <Button size="sm" className=" ">
                  Join
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="w-full bg-primary mt-6 py-4 rounded-t-[2.5rem] text-center">
          <p className="text-white/90 text-[10px] uppercase tracking-widest font-light">
            © {new Date().getFullYear()} VASTRA. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
