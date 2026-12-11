'use client';
import React from "react";
import { Card } from "@heroui/react";
import { FiMessageSquare } from "react-icons/fi";

export default function Testimonials() {
    return (
        <section className="py-20 px-6 max-w-7xl mx-auto relative z-10 border-b border-slate-200/60">
            <div className="text-center mb-12">
                <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">Who VoltNet Is For</span>
                <h2 className="text-3xl font-extrabold mt-3 tracking-tight">Built for Three Kinds of Users</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                    { quote: "Find a station near you, check its hourly price and availability, and book a slot before you arrive.", author: "EV Drivers", role: "Book hourly charging slots" },
                    { quote: "List your charging station, set your price and availability, and receive bookings from drivers.", author: "Station Companies", role: "Manage stations and availability" },
                    { quote: "Approve stations, manage users, and see gross revenue, commission and station payouts in one report.", author: "Platform Admins", role: "Approval, users, revenue report" }
                ].map((t, i) => (
                    <Card key={i} className="p-6 bg-white/70 backdrop-blur-md border border-slate-200/50 rounded-2xl shadow-sm flex flex-col justify-between">
                        <p className="text-xs italic text-slate-500 leading-relaxed mb-6">"{t.quote}"</p>
                        <div className="flex items-center gap-2 pt-4 border-t border-slate-100">
                            <FiMessageSquare className="text-slate-400 shrink-0" size={14} />
                            <div>
                                <h4 className="text-xs font-bold text-slate-900">{t.author}</h4>
                                <p className="text-[10px] text-slate-400 font-medium">{t.role}</p>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </section>
    );
}