import React, { useState } from "react";
import { Link } from "react-router-dom";

import {
  Search,
  Star,
  Users,
  BookOpen,
  Clock,
  ArrowRight,
  SlidersHorizontal,
} from "lucide-react";

import data from "../../data.json";

function Courses() {

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredCourses = data.courses.filter((course) => {

    const matchesSearch =
      course.title.toLowerCase().includes(search.toLowerCase()) ||
      course.teacher.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" ||
      course.category === category;

    return matchesSearch && matchesCategory;
  });

  return (

    <main className="min-h-screen bg-[var(--body-bg)] text-[var(--text-primary)] transition-colors duration-300">

      {/* HERO */}

      <section className="max-w-7xl mx-auto px-6 lg:px-10 pt-20 pb-12">

        <div className="text-center max-w-3xl mx-auto">

          <p className="text-emerald-400 font-semibold mb-4">
            EXPLORE OUR COURSES
          </p>

          <h1 className="text-5xl md:text-6xl font-black">
            Learn Something
            <span className="text-emerald-400">
              {" "}Amazing
            </span>
          </h1>

          <p className="mt-6 text-[var(--text-secondary)] text-lg leading-8">
            Choose from our carefully designed courses and start
            building your future today.
          </p>

        </div>

      </section>


      {/* FILTERS */}

      <section className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="flex flex-col lg:flex-row gap-4 justify-between mb-12">

          <div className="relative flex-1 max-w-xl">

            <Search
              size={20}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
            />

            <input
              type="text"
              placeholder="Search courses..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-14 pr-5 py-4 rounded-2xl bg-[var(--input-bg)] border border-[var(--border-color)] outline-none text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-emerald-500 transition"
            />

          </div>


          <div className="flex items-center gap-3">

            <SlidersHorizontal
              size={20}
              className="text-emerald-400"
            />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="px-5 py-4 rounded-2xl bg-[var(--input-bg)] border border-[var(--border-color)] text-[var(--text-primary)] outline-none cursor-pointer"
            >

              <option value="All">
                All Categories
              </option>

              {data.categories.map((item) => (

                <option
                  key={item.id}
                  value={item.name}
                >
                  {item.name}
                </option>

              ))}

            </select>

          </div>

        </div>


        {/* COURSES */}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7 pb-24">

          {filteredCourses.map((course) => (

            <div
              key={course.id}
              className="group overflow-hidden rounded-3xl bg-[var(--card-bg)] border border-[var(--border-color)] hover:border-emerald-500 transition duration-300"
            >

              {/* IMAGE */}

              <div className="relative h-52 overflow-hidden">

                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />

                <div className="absolute inset-0 bg-black/30"></div>

                <span className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-emerald-500 text-white text-xs font-semibold">
                  {course.category}
                </span>

              </div>


              {/* CONTENT */}

              <div className="p-6">

                <div className="flex items-center gap-2 text-sm text-emerald-400 mb-3">

                  <Star
                    size={16}
                    fill="currentColor"
                  />

                  {course.rating}

                  <span className="text-[var(--text-secondary)]">
                    ({course.students} students)
                  </span>

                </div>


                <h2 className="text-xl font-bold mb-3 group-hover:text-emerald-400 transition">
                  {course.title}
                </h2>


                <p className="text-[var(--text-secondary)] text-sm leading-6 line-clamp-2">
                  {course.description}
                </p>


                <p className="mt-4 text-sm text-[var(--text-secondary)]">
                  By{" "}
                  <span className="text-[var(--text-primary)] font-medium">
                    {course.teacher}
                  </span>
                </p>


                <div className="flex items-center gap-4 mt-5 pt-5 border-t border-[var(--border-color)] text-sm text-[var(--text-secondary)]">

                  <span className="flex items-center gap-1.5">
                    <BookOpen size={16} />
                    {course.lessons} lessons
                  </span>

                  <span className="flex items-center gap-1.5">
                    <Clock size={16} />
                    {course.duration}
                  </span>

                </div>


                <div className="flex items-center justify-between mt-6">

                  <span className="text-2xl font-black text-emerald-400">
                    ${course.price}
                  </span>

                  <Link
                    to={`/courses/${course.id}`}
                    className="flex items-center gap-2 text-sm font-semibold text-emerald-400 hover:text-emerald-300 transition"
                  >
                    View Course
                    <ArrowRight size={17} />
                  </Link>

                </div>

              </div>

            </div>

          ))}

        </div>

      </section>

    </main>

  );
}

export default Courses;