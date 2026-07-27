import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Users,
  Award,
  Play,
  CheckCircle,
} from "lucide-react";

function Home() {
  return (
    <main className="min-h-screen bg-[var(--body-bg)] text-[var(--text-primary)] transition-colors duration-300">

      {/* HERO */}

      <section className="relative overflow-hidden">

        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-24 lg:py-32">

          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* LEFT */}

            <div>

              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-8">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                Learn. Grow. Succeed.
              </div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight">

                Build Your
                <span className="block text-emerald-400">
                  Future With
                </span>

                Knowledge.

              </h1>

              <p className="mt-7 text-lg leading-8 text-[var(--text-secondary)] max-w-xl">

                Learn modern technologies from professional instructors
                and build the skills you need for your dream career.

              </p>

              <div className="flex flex-wrap gap-4 mt-10">

                <Link
                  to="/courses"
                  className="inline-flex items-center gap-3 px-7 py-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white font-semibold transition shadow-[0_0_30px_rgba(16,185,129,0.25)]"
                >
                  Explore Courses
                  <ArrowRight size={20} />
                </Link>

                <Link
                  to="/about"
                  className="inline-flex items-center gap-3 px-7 py-4 rounded-full border border-[var(--border-color)] text-[var(--text-primary)] hover:border-emerald-500 hover:text-emerald-400 transition"
                >
                  Learn More
                </Link>

              </div>

            </div>


            {/* RIGHT */}

            <div className="relative">

              <div className="absolute -inset-10 bg-emerald-500/10 blur-3xl rounded-full"></div>

              <div className="relative bg-[var(--card-bg)] border border-[var(--border-color)] rounded-3xl p-6 shadow-2xl">

                <div className="flex items-center justify-between mb-6">

                  <div>

                    <p className="text-sm text-[var(--text-secondary)]">
                      Featured Course
                    </p>

                    <h3 className="text-xl font-bold mt-1">
                      React Fundamentals
                    </h3>

                  </div>

                  <div className="w-12 h-12 rounded-2xl bg-emerald-500 flex items-center justify-center">
                    <Play size={22} fill="white" />
                  </div>

                </div>

                <div className="h-48 rounded-2xl bg-gradient-to-br from-emerald-400/30 to-emerald-900/30 flex items-center justify-center">

                  <div className="w-20 h-20 rounded-full bg-emerald-500 flex items-center justify-center shadow-xl">
                    <Play size={30} fill="white" />
                  </div>

                </div>

                <div className="grid grid-cols-3 gap-3 mt-5">

                  <div className="p-3 rounded-xl bg-[var(--input-bg)]">
                    <p className="text-xs text-[var(--text-secondary)]">
                      Lessons
                    </p>
                    <p className="font-bold mt-1">
                      42
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-[var(--input-bg)]">
                    <p className="text-xs text-[var(--text-secondary)]">
                      Students
                    </p>
                    <p className="font-bold mt-1">
                      2.4K
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-[var(--input-bg)]">
                    <p className="text-xs text-[var(--text-secondary)]">
                      Rating
                    </p>
                    <p className="font-bold mt-1">
                      4.9 ⭐
                    </p>
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* STATS */}

      <section className="border-y border-[var(--border-color)] bg-[var(--card-bg)]">

        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12">

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

            <div className="flex items-center gap-4">

              <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                <BookOpen size={25} />
              </div>

              <div>
                <h3 className="text-2xl font-bold">
                  30+
                </h3>
                <p className="text-sm text-[var(--text-secondary)]">
                  Courses
                </p>
              </div>

            </div>


            <div className="flex items-center gap-4">

              <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                <Users size={25} />
              </div>

              <div>
                <h3 className="text-2xl font-bold">
                  25K+
                </h3>
                <p className="text-sm text-[var(--text-secondary)]">
                  Students
                </p>
              </div>

            </div>


            <div className="flex items-center gap-4">

              <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                <Award size={25} />
              </div>

              <div>
                <h3 className="text-2xl font-bold">
                  98%
                </h3>
                <p className="text-sm text-[var(--text-secondary)]">
                  Success Rate
                </p>
              </div>

            </div>


            <div className="flex items-center gap-4">

              <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                <CheckCircle size={25} />
              </div>

              <div>
                <h3 className="text-2xl font-bold">
                  24/7
                </h3>
                <p className="text-sm text-[var(--text-secondary)]">
                  Support
                </p>
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* WHY US */}

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-24">

        <div className="text-center max-w-2xl mx-auto">

          <p className="text-emerald-400 font-semibold mb-3">
            WHY EMERALD?
          </p>

          <h2 className="text-4xl md:text-5xl font-black">
            Everything You Need To Grow
          </h2>

          <p className="mt-5 text-[var(--text-secondary)] leading-7">
            We give you the knowledge, tools and support to become
            a professional developer.
          </p>

        </div>


        <div className="grid md:grid-cols-3 gap-6 mt-14">

          {[
            {
              title: "Learn From Experts",
              text: "Get practical knowledge from experienced professionals.",
            },
            {
              title: "Real World Projects",
              text: "Build real projects and create an impressive portfolio.",
            },
            {
              title: "Career Growth",
              text: "Develop skills that help you achieve your career goals.",
            },
          ].map((item, index) => (

            <div
              key={index}
              className="p-8 rounded-3xl bg-[var(--card-bg)] border border-[var(--border-color)] hover:border-emerald-500 transition"
            >

              <div className="w-14 h-14 rounded-2xl bg-emerald-500 flex items-center justify-center mb-6">
                <CheckCircle size={25} />
              </div>

              <h3 className="text-xl font-bold mb-3">
                {item.title}
              </h3>

              <p className="text-[var(--text-secondary)] leading-7">
                {item.text}
              </p>

            </div>

          ))}

        </div>

      </section>

    </main>
  );
}

export default Home;