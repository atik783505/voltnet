'use client';
import React from "react";

export default function Statistics() {
    return (
        <section className="py-16 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white relative overflow-hidden w-full">
            <div className="absolute inset-0 bg-blue-600/10 blur-[80px] rounded-full translate-x-1/2 pointer-events-none" />
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center relative z-10">
                {[
                    { val: "3", label: "User Roles: Driver, Company, Admin" },
                    { val: "Hourly", label: "Slot Booking, Conflict-Checked" },
                    { val: "BDT", label: "Transparent Hourly Pricing" },
                    { val: "10%", label: "Platform Commission per Booking" }
                ].map((stat, i) => (
                    <div key={i} className="space-y-1">
                        <h3 className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-amber-400">{stat.val}</h3>
                        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{stat.label}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}