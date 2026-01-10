"use client";

import React from "react";
import { Store, Target, Heart, Award, Users, TrendingUp, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function AboutSection() {
  const stats = [
    { icon: Users, value: "50K+", label: "Happy Customers" },
    { icon: Store, value: "10K+", label: "Products" },
    { icon: Award, value: "15+", label: "Awards Won" },
    { icon: TrendingUp, value: "99%", label: "Satisfaction Rate" },
  ];

  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description: "To provide unmatched value with premium quality and transparent service.",
    },
    {
      icon: Heart,
      title: "Our Values",
      description: "Integrity, craftsmanship, customer-first mindset, and long-term trust.",
    },
    {
      icon: Award,
      title: "Our Promise",
      description: "Consistent quality, honest pricing, and dedicated support—always.",
    },
  ];

  const team = [
    {
      name: "Sarah Johnson",
      role: "CEO & Founder",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    },
    {
      name: "Michael Chen",
      role: "CTO",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    },
    {
      name: "Emily Rodriguez",
      role: "Head of Marketing",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    },
    {
      name: "David Kim",
      role: "Operations Manager",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    },
  ];

  return (
    <div className="bg-[#FAFAF9] min-h-screen selection:bg-amber-100">
      {/* --- HERO SECTION --- */}
      <section className="relative h-[500px] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920"
            className="w-full h-full object-cover opacity-80"
            alt="Hero"
          />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-amber-700 font-bold tracking-[0.3em] uppercase text-xs block mb-4"
          >
            Luxury Exports Since 2020
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-6xl md:text-8xl font-serif text-slate-900 mb-6 tracking-tight"
          >
            About Vastra
            {/* <span className="italic text-stone-500 font-light">Vastra</span> */}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-slate-900  text-lg md:text-xl max-w-2xl mx-auto font-normal leading-relaxed"
          >
            Delivering excellence with commitment, trust, and premium quality global fashion.
          </motion.p>
        </div>
      </section>

      {/* --- STATS SECTION (BENTO STYLE) --- */}
      <section className="py-5 container mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`p-10 rounded-[2.5rem] border transition-all duration-500 ${
                index % 2 === 0
                  ? "bg-white border-stone-100 shadow-xl shadow-stone-200/40"
                  : "bg-stone-50 border-stone-200"
              } flex flex-col items-center text-center`}
            >
              <div className="p-4 bg-amber-50 rounded-2xl text-amber-700 mb-4">
                <stat.icon size={28} strokeWidth={1.5} />
              </div>
              <div className="text-4xl font-bold text-slate-900 mb-1 tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- OUR STORY SECTION --- */}
      <section className="py-5">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-6xl text-slate-900 mb-8 leading-tight">
                Our Journey & <br />{" "}
                <span className=" font-light text-amber-700">Visionary Story</span>
              </h2>
              <div className="space-y-6 text-lg text-slate-600 font-light leading-relaxed border-l-2 border-amber-200 pl-8">
                <p>
                  Founded in 2020, our journey began with a simple mission—deliver premium
                  quality clothing without compromise. We handle everything from design to
                  global shipping.
                </p>
                <p>
                  Today, we proudly serve thousands of customers worldwide, built on trust,
                  craftsmanship, and unmatched service consistency from Jaipur to the world.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop"
                className="rounded-[3rem] shadow-2xl transition-all duration-700 hover:scale-105"
                alt="Story"
              />
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-amber-50 rounded-full -z-10 blur-3xl opacity-60" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- VALUES SECTION --- */}
      <section className="py-5 bg-white/50 border-y border-stone-200">
        <div className="container mx-auto px-6">
          <div className="text-center mb-5">
            <h2 className="text-4xl font-serif text-slate-900 mb-4">What Drives Us</h2>
            <div className="h-1 w-20 bg-amber-500 mx-auto rounded-full" />
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -10 }}
                className="bg-white p-12 rounded-[3rem] border border-stone-100 shadow-sm hover:shadow-xl transition-all"
              >
                <div className="w-14 h-14 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-700 mb-6">
                  <value.icon size={26} strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-serif text-slate-900 mb-4">{value.title}</h3>
                <p className="text-slate-500 font-light leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- TEAM SECTION --- */}
      <section className="py-5 pb-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-serif text-slate-900 mb-16 tracking-tight">
            Meet The Visionaries
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {team.map((member, index) => (
              <motion.div key={index} className="group">
                <div className="relative mb-6 overflow-hidden rounded-[2.5rem]">
                  <img
                    src={member.image}
                    className="w-full h-96 object-cover group-hover:scale-110 transition-all duration-700"
                    alt={member.name}
                  />
                  <div className="absolute inset-0 bg-stone-900/10 group-hover:bg-transparent transition-all" />
                </div>
                <h3 className="text-xl font-serif text-slate-900 mb-1 tracking-tight">
                  {member.name}
                </h3>
                <p className="text-amber-600 text-xs font-bold tracking-widest uppercase">
                  {member.role}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
