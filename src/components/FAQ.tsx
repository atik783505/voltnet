'use client';
import React from "react";
import { FiHelpCircle } from "react-icons/fi";

export default function FAQ() {
    return (
        <section className="py-20 px-6 max-w-4xl mx-auto relative z-10 border-b border-slate-200/60">
            <div className="text-center mb-12">
                <span className="text-xs font-bold uppercase tracking-widest text-slate-500 bg-slate-100 px-3 py-1 rounded-full">FAQ</span>
                <h2 className="text-3xl font-extrabold mt-3 tracking-tight">Common Questions</h2>
            </div>
            <div className="space-y-4">
                {[
                    { q: "Which connector types can I book?", a: "Each station lists its connector type (for example CCS 2 or AC Type 2). Check the station page before booking to match your vehicle." },
                    { q: "How long does charging take?", a: "It depends on the station power output and your vehicle. Stations list their kW rating, and you book by the hour." },
                    { q: "How do I pay?", a: "Online payment is not integrated yet. Your booking shows payment as pending and you pay at the station (bKash or card)." }
                ].map((faq, i) => (
                    <div key={i} className="p-5 bg-white border border-slate-200/60 rounded-xl shadow-sm">
                        <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                            <FiHelpCircle className="text-blue-500 shrink-0" size={16} /> {faq.q}
                        </h3>
                        <p className="text-xs text-slate-500 mt-2 ml-6 leading-relaxed">{faq.a}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}