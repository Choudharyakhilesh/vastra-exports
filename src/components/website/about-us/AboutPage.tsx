"use client";

import React from "react";
import { motion } from "framer-motion";
import { Truck, ShieldCheck, RefreshCcw, Headset, ArrowRight, Diamond } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AboutSection() {
  const serviceHighlights = [
    { icon: Truck, title: "Free Shipping", desc: "Capped at $39 per order" },
    { icon: ShieldCheck, title: "Secure Payments", desc: "Up to 12 months installments" },
    { icon: RefreshCcw, title: "14-Day Returns", desc: "Shop with confidence" },
    { icon: Headset, title: "24/7 Support", desc: "Delivered to your door" },
  ];

  const team = [
    {
      name: "Adrian Stone",
      role: "CEO",
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    },
    {
      name: "Karen Ryan",
      role: "Lead Designer",
      img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
    },
  ];

  return (
    <div className=" min-h-screen text-stone-900 overflow-hidden font-sans">
      {/* 1. HERO SECTION: Full Width Image + Overlay */}
      <section className="relative h-[20vh] flex items-center justify-center overflow-hidden">
        {/* <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920"
            className="w-full h-full object-cover scale-110 blur-[1px]"
            alt="Vastra Hero"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div> */}
        <div className="relative z-10 text-center text-primary px-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-serif tracking-tight"
          >
            About Vastra
          </motion.h1>
        </div>
      </section>

      {/* 2. OUR STORY SECTION: Split Layout */}
      <section className="py-10 px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800"
                alt="Our Story"
                className="w-full object-cover aspect-[4/3]"
              />
            </div>
            {/* Overlay badge like in your image */}
            <div className="absolute -top-6 -left-6 bg-white p-4 rounded-xl shadow-lg max-w-[200px] hidden md:block border border-stone-100">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center">
                  👗
                </div>
                <p className="text-[10px] font-bold text-stone-400 uppercase">Just Bought!</p>
              </div>
              <p className="text-xs font-serif italic">Rena Vox Set</p>
              <p className="text-[9px] text-stone-400 mt-1">5 mins ago • Jaipur</p>
            </div>
          </motion.div>

          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-serif">Our Story</h2>
            <h3 className="text-xl font-medium text-stone-600 italic">
              Crafting elegance since 2020.
            </h3>
            <p className="text-stone-500 leading-relaxed font-light">
              Founded on the principles of luxury and accessibility, Vastra Exports brings the
              rich textile heritage of India to the global stage. We believe that fashion should
              be a seamless blend of traditional craftsmanship and contemporary aesthetics.
            </p>
            <p className="text-stone-500 leading-relaxed font-light">
              Every piece in our collection is meticulously curated, ensuring that our clients
              receive nothing but the finest quality. From sourcing raw materials to the final
              stitch, we maintain a standard that speaks for itself.
            </p>
          </div>
        </div>
      </section>

      {/* 3. BEHIND THE BRANDS: Team Section */}
      <section className="py-24 bg-stone-700 text-white rounded-2xl relative overflow-hidden">
        {/* Subtle background text like high-end sites */}
        <div className="absolute top-0 left-0 text-[15rem] font-serif opacity-5 select-none pointer-events-none -translate-x-20">
          VASTRA
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-4 space-y-6">
              <h2 className="text-4xl md:text-5xl font-serif">Behind The Brands</h2>
              <p className="text-stone-400 font-light leading-relaxed">
                We are a female-founded, 100% human-led team of collaborative dreamers who value
                innovation, curiosity, and free-thinking fearlessness in everything we do.
              </p>
            </div>

            <div className="lg:col-span-8 grid sm:grid-cols-2 gap-8">
              {team.map((member, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -10 }}
                  className="bg-white rounded-2xl overflow-hidden group shadow-xl"
                >
                  <div className="aspect-[4/5] overflow-hidden">
                    <img
                      src={member.img}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      alt={member.name}
                    />
                  </div>
                  <div className="p-6 text-stone-900">
                    <h4 className="text-xl font-serif">{member.name}</h4>
                    <p className="text-xs text-stone-400 uppercase tracking-widest font-bold mt-1">
                      {member.role}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. MISSION STATEMENT */}
      <section className="py-10 text-center px-6">
        <div className="max-w-4xl mx-auto space-y-8">
          <Diamond className="w-12 h-12 mx-auto text-stone-300" strokeWidth={1} />
          <h2 className="text-4xl md:text-6xl font-serif leading-tight">
            We’re committing to create the change we want to see in the world
          </h2>
        </div>
      </section>

      {/* 5. SERVICE HIGHLIGHTS: Icon Bar */}
      <section className="pb-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {serviceHighlights.map((item, i) => (
            <div
              key={i}
              className="p-8 bg-white border border-stone-100 rounded-2xl text-center space-y-4 hover:shadow-lg transition-all"
            >
              <item.icon className="w-8 h-8 mx-auto text-stone-400" strokeWidth={1.5} />
              <div>
                <h4 className="font-bold text-sm uppercase tracking-wider">{item.title}</h4>
                <p className="text-xs text-stone-400 mt-1">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
