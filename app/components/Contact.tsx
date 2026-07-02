"use client";

import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function Contact() {
  return (
    <section className="section fade-up" id="contact">
      <h2 className="heading">
        Contact <span className="gradient-text">Me</span>
      </h2>

      <div className="grid md:grid-cols-2 gap-10 items-center">
        {/* Left Side */}
        <div className="card space-y-6">
          <div className="flex items-center gap-4">
            <Mail className="text-blue-400" size={26} />
            <div>
              <h3 className="font-semibold">Email</h3>
              <p className="text-gray-400">
                sritharani1418@gmail.com
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Phone className="text-blue-400" size={26} />
            <div>
              <h3 className="font-semibold">Phone</h3>
              <p className="text-gray-400">
                +91 8248659922
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <MapPin className="text-blue-400" size={26} />
            <div>
              <h3 className="font-semibold">Location</h3>
              <p className="text-gray-400">
                Tamil Nadu, India
              </p>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <form className="card space-y-5">
          <input
            type="text"
            placeholder="Sritharani"
            className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700 outline-none focus:border-blue-500"
          />

          <input
            type="email"
            placeholder="sritharani1418"
            className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700 outline-none focus:border-blue-500"
          />

          <textarea
            rows={5}
            placeholder="Your Message"
            className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700 outline-none focus:border-blue-500 resize-none"
          />

          <button className="btn flex items-center gap-2">
            <Send size={18} />
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}