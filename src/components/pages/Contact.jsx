import React, { useState } from "react";

import {
  Mail,
  Phone,
  MapPin,
  Send,
  Clock,
} from "lucide-react";

function Contact() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    message: "",
  });

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

  };

  const handleSubmit = (e) => {

    e.preventDefault();

    alert("Your message has been sent successfully!");

    setForm({
      name: "",
      email: "",
      phone: "",
      course: "",
      message: "",
    });

  };

  return (

    <main className="min-h-screen bg-[var(--body-bg)] text-[var(--text-primary)] transition-colors duration-300">

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-24">

        <div className="text-center max-w-2xl mx-auto">

          <p className="text-emerald-400 font-semibold mb-3">
            GET IN TOUCH
          </p>

          <h1 className="text-5xl font-black">
            Let's Start Your
            <span className="text-emerald-400">
              {" "}Journey
            </span>
          </h1>

          <p className="mt-6 text-[var(--text-secondary)] leading-7">
            Have questions about our courses? Send us a message
            and our team will contact you.
          </p>

        </div>


        <div className="grid lg:grid-cols-5 gap-10 mt-16">

          {/* INFO */}

          <div className="lg:col-span-2 space-y-5">

            <div className="p-6 rounded-3xl bg-[var(--card-bg)] border border-[var(--border-color)]">

              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-4">

                <Mail size={22} />

              </div>

              <h3 className="font-bold text-lg">
                Email
              </h3>

              <p className="text-[var(--text-secondary)] mt-2">
                hello@emerald.uz
              </p>

            </div>


            <div className="p-6 rounded-3xl bg-[var(--card-bg)] border border-[var(--border-color)]">

              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-4">

                <Phone size={22} />

              </div>

              <h3 className="font-bold text-lg">
                Phone
              </h3>

              <p className="text-[var(--text-secondary)] mt-2">
                +998 90 123 45 67
              </p>

            </div>


            <div className="p-6 rounded-3xl bg-[var(--card-bg)] border border-[var(--border-color)]">

              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-4">

                <MapPin size={22} />

              </div>

              <h3 className="font-bold text-lg">
                Location
              </h3>

              <p className="text-[var(--text-secondary)] mt-2">
                Tashkent, Uzbekistan
              </p>

            </div>


            <div className="p-6 rounded-3xl bg-[var(--card-bg)] border border-[var(--border-color)]">

              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-4">

                <Clock size={22} />

              </div>

              <h3 className="font-bold text-lg">
                Working Hours
              </h3>

              <p className="text-[var(--text-secondary)] mt-2">
                Monday - Saturday: 09:00 - 20:00
              </p>

            </div>

          </div>


          {/* FORM */}

          <form
            onSubmit={handleSubmit}
            className="lg:col-span-3 p-8 md:p-10 rounded-3xl bg-[var(--card-bg)] border border-[var(--border-color)]"
          >

            <div className="grid md:grid-cols-2 gap-5">

              <div>

                <label className="block text-sm font-medium mb-2">
                  Your Name
                </label>

                <input
                  required
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full px-5 py-4 rounded-2xl bg-[var(--input-bg)] border border-[var(--border-color)] outline-none text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-emerald-500 transition"
                />

              </div>


              <div>

                <label className="block text-sm font-medium mb-2">
                  Email Address
                </label>

                <input
                  required
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full px-5 py-4 rounded-2xl bg-[var(--input-bg)] border border-[var(--border-color)] outline-none text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-emerald-500 transition"
                />

              </div>


              <div>

                <label className="block text-sm font-medium mb-2">
                  Phone Number
                </label>

                <input
                  required
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+998 90 123 45 67"
                  className="w-full px-5 py-4 rounded-2xl bg-[var(--input-bg)] border border-[var(--border-color)] outline-none text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-emerald-500 transition"
                />

              </div>


              <div>

                <label className="block text-sm font-medium mb-2">
                  Choose Course
                </label>

                <select
                  required
                  name="course"
                  value={form.course}
                  onChange={handleChange}
                  className="w-full px-5 py-4 rounded-2xl bg-[var(--input-bg)] border border-[var(--border-color)] outline-none text-[var(--text-primary)] focus:border-emerald-500 transition"
                >

                  <option value="">
                    Select a course
                  </option>

                  <option>
                    React Fundamentals
                  </option>

                  <option>
                    JavaScript Complete Guide
                  </option>

                  <option>
                    Python Programming
                  </option>

                  <option>
                    UI Design Basics
                  </option>

                </select>

              </div>

            </div>


            <div className="mt-5">

              <label className="block text-sm font-medium mb-2">
                Your Message
              </label>

              <textarea
                required
                name="message"
                value={form.message}
                onChange={handleChange}
                rows="6"
                placeholder="Write your message..."
                className="w-full px-5 py-4 rounded-2xl bg-[var(--input-bg)] border border-[var(--border-color)] outline-none resize-none text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-emerald-500 transition"
              />

            </div>


            <button
              type="submit"
              className="mt-6 flex items-center justify-center gap-3 w-full py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-bold transition"
            >

              Send Message

              <Send size={19} />

            </button>

          </form>

        </div>

      </section>

    </main>

  );

}

export default Contact;