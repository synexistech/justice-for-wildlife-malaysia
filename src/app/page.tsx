"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Scale, Database, Lock, ChevronRight, Facebook, Twitter, Instagram, Youtube, CheckCircle2, Mail, Phone, MapPin } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      {/* Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 flex h-16 items-center justify-between border-b border-slate-200 bg-white/90 px-6 backdrop-blur-md shadow-sm">
        <div className="flex items-center gap-2">
          <Scale className="h-6 w-6 text-blue-900" />
          <span className="text-lg font-bold text-slate-900">JWM Repository</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" className="text-xs text-slate-600 hover:text-blue-900 hover:bg-blue-50 gap-2">
              <img src="https://flagcdn.com/w20/my.png" alt="MY" className="w-5 rounded-sm shadow-sm" /> BM
            </Button>
            <Button variant="ghost" size="sm" className="text-xs text-slate-600 hover:text-blue-900 hover:bg-blue-50 gap-2">
              <img src="https://flagcdn.com/w20/gb.png" alt="UK" className="w-5 rounded-sm shadow-sm" /> EN
            </Button>
          </div>
          <Link href="/login">
            <Button variant="ghost" className="text-sm font-medium text-slate-700 hover:text-blue-900 hover:bg-blue-50">
              Sign In
            </Button>
          </Link>
        </div>
      </header>

      {/* Social Media Sidebar */}
      <div className="fixed left-0 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-2 p-2 bg-white/80 backdrop-blur-md rounded-r-xl border-y border-r border-slate-200 shadow-md">
        <Button variant="ghost" size="icon" className="text-blue-600 hover:bg-blue-50"><Facebook className="h-5 w-5" /></Button>
        <Button variant="ghost" size="icon" className="text-sky-500 hover:bg-sky-50"><Twitter className="h-5 w-5" /></Button>
        <Button variant="ghost" size="icon" className="text-pink-600 hover:bg-pink-50"><Instagram className="h-5 w-5" /></Button>
        <Button variant="ghost" size="icon" className="text-red-600 hover:bg-red-50"><Youtube className="h-5 w-5" /></Button>
      </div>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden pt-16 text-center">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 z-0">
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: "url('/hero-bg.png')" }}
            />
            <div className="absolute inset-0 bg-slate-900/90" /> {/* Dark overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 via-transparent to-slate-900" />
          </div>

          <div className="container relative z-10 px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              <div className="inline-flex items-center rounded-full border border-blue-500/30 bg-blue-900/50 px-3 py-1 text-sm font-medium text-blue-200 shadow-sm backdrop-blur-sm">
                <span className="flex h-2 w-2 rounded-full bg-blue-400 mr-2 animate-pulse"></span>
                Official National Repository
              </div>
              <h1 className="text-4xl font-extrabold tracking-tighter text-white sm:text-5xl md:text-6xl lg:text-7xl max-w-4xl mx-auto">
                Enhancing Prosecutorial Capacity for <span className="text-yellow-400">Wildlife Crimes</span>
              </h1>
              <p className="mx-auto max-w-[700px] text-slate-300 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed font-medium">
                A centralized, secure digital repository empowering Malaysian prosecutors, judges, and law enforcement with critical legal data and species intelligence.
              </p>
            </motion.div>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center mt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Link href="/login">
                <Button size="lg" className="bg-yellow-500 text-slate-900 hover:bg-yellow-400 font-bold px-8 h-12 text-lg shadow-lg hover:shadow-xl transition-all">
                  Login Portal
                </Button>
              </Link>
              <Link href="/register">
                <Button variant="outline" size="lg" className="border-slate-400 text-white hover:bg-white/10 font-semibold px-8 h-12 text-lg bg-white/5 backdrop-blur-sm">
                  Request Access
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section className="py-24 bg-white relative overflow-hidden border-y border-slate-100">
          <div className="container px-4 md:px-6 relative z-10">
            <div className="grid gap-12 lg:grid-cols-2 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-blue-900">Protecting Malaysia's Heritage</h2>
                <p className="text-slate-600 text-lg leading-relaxed">
                  Justice for Wildlife Malaysia (JWM) is dedicated to strengthening the legal framework surrounding wildlife conservation. By equipping prosecutors with comprehensive legal resources, case precedents, and species identification guides, we ensure that wildlife criminals face the full weight of the law.
                </p>
                <ul className="space-y-3 text-slate-700">
                  <li className="flex items-center gap-3"><CheckCircle2 className="text-green-600 h-5 w-5" /> Centralized Case Repository</li>
                  <li className="flex items-center gap-3"><CheckCircle2 className="text-green-600 h-5 w-5" /> Expert Witness Directory</li>
                  <li className="flex items-center gap-3"><CheckCircle2 className="text-green-600 h-5 w-5" /> Real-time Crime Analytics</li>
                </ul>
              </div>
              <div className="relative h-[400px] rounded-2xl overflow-hidden border border-slate-200 shadow-2xl bg-slate-100">
                <img
                  src="/meeting.png"
                  alt="JWM Strategic Meeting"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent" />
              </div>
            </div>
          </div>
        </section>

        {/* Stats / Impact Section */}
        <section className="py-20 bg-blue-900 text-white">
          <div className="container px-4 md:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div className="space-y-2">
                <h3 className="text-4xl font-bold text-white">1,200+</h3>
                <p className="text-sm text-blue-200 uppercase tracking-wider">Cases Archived</p>
              </div>
              <div className="space-y-2">
                <h3 className="text-4xl font-bold text-yellow-400">85%</h3>
                <p className="text-sm text-blue-200 uppercase tracking-wider">Conviction Rate</p>
              </div>
              <div className="space-y-2">
                <h3 className="text-4xl font-bold text-white">14</h3>
                <p className="text-sm text-blue-200 uppercase tracking-wider">States Covered</p>
              </div>
              <div className="space-y-2">
                <h3 className="text-4xl font-bold text-yellow-400">24/7</h3>
                <p className="text-sm text-blue-200 uppercase tracking-wider">System Uptime</p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact / Footer Section */}
        <section className="py-24 bg-slate-50 text-slate-900">
          <div className="container px-4 md:px-6 text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl mb-8 text-blue-900">Ready to Join the Fight?</h2>
            <p className="text-slate-600 max-w-2xl mx-auto mb-12">
              Access to the National Digital Repository is restricted to authorized personnel. Contact us to verify your credentials.
            </p>
            <div className="flex flex-col md:flex-row gap-8 justify-center items-center text-slate-600">
              <div className="flex items-center gap-2 hover:text-blue-900 transition-colors cursor-pointer">
                <Mail className="h-5 w-5 text-blue-600" /> support@jwm.gov.my
              </div>
              <div className="flex items-center gap-2 hover:text-blue-900 transition-colors cursor-pointer">
                <Phone className="h-5 w-5 text-blue-600" /> +603-8888 1234
              </div>
              <div className="flex items-center gap-2 hover:text-blue-900 transition-colors cursor-pointer">
                <MapPin className="h-5 w-5 text-blue-600" /> Putrajaya, Malaysia
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
