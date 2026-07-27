import React from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import {
  ArrowLeft,
  Star,
  Users,
  BookOpen,
  Clock,
  CheckCircle,
  Award,
} from "lucide-react";

import data from "../../data.json";

function CourseSingle() {

  const { id } = useParams();
  const navigate = useNavigate();

  const course = data.courses.find(
    (item) => item.id === Number(id)
  );

  if (!course) {

    return (

      <main className="min-h-screen flex items-center justify-center bg-[var(--body-bg)] text-[var(--text-primary)]">

        <div className="text-center">

          <h1 className="text-5xl font-black mb-5">
            Course Not Found
          </h1>

          <Link
            to="/courses"
            className="text-emerald-400"
          >
            Back to Courses
          </Link>

        </div>

      </main>

    );

  }

  return (

    <main className="min-h-screen bg-[var(--body-bg)] text-[var(--text-primary)] transition-colors duration-300">

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-12">

        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-[var(--text-secondary)] hover:text-emerald-400 transition mb-10"
        >
          <ArrowLeft size={20} />
          Back
        </button>


        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* IMAGE */}

          <div className="relative rounded-3xl overflow-hidden border border-[var(--border-color)]">

            <img
              src={course.image}
              alt={course.title}
              className="w-full h-[420px] object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>

            <div className="absolute bottom-6 left-6">

              <span className="px-4 py-2 rounded-full bg-emerald-500 text-white text-sm font-semibold">
                {course.category}
              </span>

            </div>

          </div>


          {/* CONTENT */}

          <div>

            <div className="flex items-center gap-3 mb-5">

              <span className="flex items-center gap-1 text-emerald-400">
                <Star
                  size={19}
                  fill="currentColor"
                />
                {course.rating}
              </span>

              <span className="text-[var(--text-secondary)]">
                {course.students} students
              </span>

            </div>


            <h1 className="text-4xl md:text-5xl font-black leading-tight">
              {course.title}
            </h1>


            <p className="mt-6 text-lg leading-8 text-[var(--text-secondary)]">
              {course.description}
            </p>


            <p className="mt-5 text-[var(--text-secondary)]">
              Instructor:{" "}
              <span className="text-[var(--text-primary)] font-semibold">
                {course.teacher}
              </span>
            </p>


            <div className="grid grid-cols-2 gap-4 mt-8">

              <div className="p-5 rounded-2xl bg-[var(--card-bg)] border border-[var(--border-color)]">

                <BookOpen
                  className="text-emerald-400 mb-3"
                />

                <p className="text-sm text-[var(--text-secondary)]">
                  Lessons
                </p>

                <p className="text-xl font-bold mt-1">
                  {course.lessons}
                </p>

              </div>


              <div className="p-5 rounded-2xl bg-[var(--card-bg)] border border-[var(--border-color)]">

                <Clock
                  className="text-emerald-400 mb-3"
                />

                <p className="text-sm text-[var(--text-secondary)]">
                  Duration
                </p>

                <p className="text-xl font-bold mt-1">
                  {course.duration}
                </p>

              </div>

            </div>


            <div className="flex items-center gap-5 mt-8">

              <span className="text-4xl font-black text-emerald-400">
                ${course.price}
              </span>

              <button
                onClick={() => navigate("/contact")}
                className="px-8 py-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white font-bold transition shadow-[0_0_25px_rgba(16,185,129,0.25)]"
              >
                Enroll Now
              </button>

            </div>

          </div>

        </div>

      </section>


      {/* WHAT YOU WILL LEARN */}

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20">

        <div className="max-w-3xl">

          <p className="text-emerald-400 font-semibold mb-3">
            COURSE BENEFITS
          </p>

          <h2 className="text-4xl font-black">
            What You Will Learn
          </h2>

          <div className="grid md:grid-cols-2 gap-5 mt-10">

            {[
              "Build real-world projects",
              "Learn practical development skills",
              "Understand modern technologies",
              "Improve your problem-solving skills",
              "Create a professional portfolio",
              "Get career-ready knowledge",
            ].map((item, index) => (

              <div
                key={index}
                className="flex items-center gap-3 text-[var(--text-secondary)]"
              >

                <CheckCircle
                  size={21}
                  className="text-emerald-400 flex-shrink-0"
                />

                {item}

              </div>

            ))}

          </div>

        </div>

      </section>

    </main>

  );

}

export default CourseSingle;