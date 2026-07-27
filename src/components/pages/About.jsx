import React from "react";

import {
  MapPin,
  Users,
  Award,
  BookOpen,
  Laptop,
  Clock,
  CheckCircle,
  Trophy,
} from "lucide-react";

function About() {

  return (

    <main className="min-h-screen bg-[var(--body-bg)] text-[var(--text-primary)] transition-colors duration-300">

      {/* HERO */}

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-24">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <div>

            <p className="text-emerald-400 font-semibold mb-4">
              ABOUT EMERALD
            </p>

            <h1 className="text-5xl md:text-6xl font-black leading-tight">

              Learn Today.
              <span className="block text-emerald-400">
                Lead Tomorrow.
              </span>

            </h1>

            <p className="mt-7 text-lg text-[var(--text-secondary)] leading-8">
              Emerald Learning Center is a modern educational platform
              where students learn the most demanded technologies from
              experienced professionals.
            </p>

            <div className="flex items-center gap-3 mt-7 text-[var(--text-secondary)]">

              <MapPin
                className="text-emerald-400"
              />

              Tashkent, Uzbekistan

            </div>

          </div>


          <div className="relative">

            <div className="absolute -inset-8 bg-emerald-500/10 blur-3xl rounded-full"></div>

            <div className="relative bg-[var(--card-bg)] border border-[var(--border-color)] rounded-3xl p-8">

              <div className="flex items-center gap-4 mb-8">

                <div className="w-16 h-16 rounded-2xl bg-emerald-500 flex items-center justify-center">

                  <BookOpen size={30} />

                </div>

                <div>

                  <h2 className="text-2xl font-black">
                    EMERALD
                  </h2>

                  <p className="text-[var(--text-secondary)]">
                    Learning Center
                  </p>

                </div>

              </div>


              <div className="grid grid-cols-2 gap-4">

                <div className="p-5 rounded-2xl bg-[var(--input-bg)]">

                  <Users className="text-emerald-400 mb-3" />

                  <h3 className="text-2xl font-black">
                    25K+
                  </h3>

                  <p className="text-sm text-[var(--text-secondary)]">
                    Students
                  </p>

                </div>


                <div className="p-5 rounded-2xl bg-[var(--input-bg)]">

                  <Award className="text-emerald-400 mb-3" />

                  <h3 className="text-2xl font-black">
                    98%
                  </h3>

                  <p className="text-sm text-[var(--text-secondary)]">
                    Success
                  </p>

                </div>


                <div className="p-5 rounded-2xl bg-[var(--input-bg)]">

                  <Laptop className="text-emerald-400 mb-3" />

                  <h3 className="text-2xl font-black">
                    30+
                  </h3>

                  <p className="text-sm text-[var(--text-secondary)]">
                    Courses
                  </p>

                </div>


                <div className="p-5 rounded-2xl bg-[var(--input-bg)]">

                  <Clock className="text-emerald-400 mb-3" />

                  <h3 className="text-2xl font-black">
                    24/7
                  </h3>

                  <p className="text-sm text-[var(--text-secondary)]">
                    Support
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* FACILITIES */}

      <section className="border-y border-[var(--border-color)] bg-[var(--card-bg)]">

        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-24">

          <div className="text-center max-w-2xl mx-auto">

            <p className="text-emerald-400 font-semibold mb-3">
              OUR ENVIRONMENT
            </p>

            <h2 className="text-4xl md:text-5xl font-black">
              Everything For Your Growth
            </h2>

          </div>


          <div className="grid md:grid-cols-3 gap-6 mt-14">

            {[
              {
                icon: Laptop,
                title: "Modern Classrooms",
                text: "Comfortable and modern classrooms with all the technology students need.",
              },
              {
                icon: Users,
                title: "Professional Mentors",
                text: "Learn from experienced developers who know the real industry.",
              },
              {
                icon: Trophy,
                title: "Career Results",
                text: "Our students build portfolios, find jobs and grow professionally.",
              },
            ].map((item, index) => {

              const Icon = item.icon;

              return (

                <div
                  key={index}
                  className="p-8 rounded-3xl bg-[var(--body-bg)] border border-[var(--border-color)] hover:border-emerald-500 transition"
                >

                  <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-6">

                    <Icon size={30} />

                  </div>

                  <h3 className="text-xl font-bold mb-4">
                    {item.title}
                  </h3>

                  <p className="text-[var(--text-secondary)] leading-7">
                    {item.text}
                  </p>

                </div>

              );

            })}

          </div>

        </div>

      </section>


      {/* STUDENT RESULTS */}

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-24">

        <div className="text-center">

          <p className="text-emerald-400 font-semibold mb-3">
            STUDENT RESULTS
          </p>

          <h2 className="text-4xl md:text-5xl font-black">
            Our Students Are Growing
          </h2>

        </div>


        <div className="grid md:grid-cols-3 gap-6 mt-14">

          {[
            {
              name: "Frontend Developer",
              result: "Career Start",
              text: "Learned React and built a professional portfolio.",
            },
            {
              name: "Full Stack Developer",
              result: "New Opportunity",
              text: "Mastered frontend and backend development.",
            },
            {
              name: "UI/UX Designer",
              result: "Professional Growth",
              text: "Created modern interfaces and real-world projects.",
            },
          ].map((item, index) => (

            <div
              key={index}
              className="p-7 rounded-3xl bg-[var(--card-bg)] border border-[var(--border-color)]"
            >

              <CheckCircle
                className="text-emerald-400 mb-5"
                size={28}
              />

              <h3 className="text-xl font-bold">
                {item.name}
              </h3>

              <p className="text-emerald-400 font-semibold mt-2">
                {item.result}
              </p>

              <p className="text-[var(--text-secondary)] leading-7 mt-4">
                {item.text}
              </p>

            </div>

          ))}

        </div>

      </section>

    </main>

  );

}

export default About;