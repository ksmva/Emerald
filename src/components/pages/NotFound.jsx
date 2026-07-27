import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Code2 } from "lucide-react";

function NotFound() {

  return (

    <main className="min-h-screen flex items-center justify-center bg-[var(--body-bg)] text-[var(--text-primary)] px-6 transition-colors duration-300">

      <div className="text-center max-w-2xl">

        <div className="flex justify-center mb-8">

          <div className="w-24 h-24 rounded-3xl bg-emerald-500 flex items-center justify-center shadow-[0_0_40px_rgba(16,185,129,0.25)]">

            <Code2
              size={48}
            />

          </div>

        </div>


        <h1 className="text-8xl md:text-9xl font-black text-emerald-400">
          404
        </h1>


        <h2 className="text-3xl md:text-4xl font-black mt-5">
          Page Not Found
        </h2>


        <p className="text-[var(--text-secondary)] text-lg leading-8 mt-5">
          Looks like this page went out of scope.
          Don't worry, let's get you back to the main page.
        </p>


        <div className="grid grid-cols-3 gap-3 mt-10 text-left">

          <div className="p-4 rounded-2xl bg-[var(--card-bg)] border border-[var(--border-color)]">

            <p className="text-emerald-400 text-sm font-bold">
              Block Scope
            </p>

            <p className="text-xs text-[var(--text-secondary)] mt-2">
              Only works inside {}
            </p>

          </div>


          <div className="p-4 rounded-2xl bg-[var(--card-bg)] border border-[var(--border-color)]">

            <p className="text-emerald-400 text-sm font-bold">
              Global Scope
            </p>

            <p className="text-xs text-[var(--text-secondary)] mt-2">
              Available everywhere
            </p>

          </div>


          <div className="p-4 rounded-2xl bg-[var(--card-bg)] border border-[var(--border-color)]">

            <p className="text-emerald-400 text-sm font-bold">
              Function Scope
            </p>

            <p className="text-xs text-[var(--text-secondary)] mt-2">
              Works inside function
            </p>

          </div>

        </div>


        <Link
          to="/"
          className="inline-flex items-center gap-3 mt-10 px-8 py-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white font-bold transition"
        >

          <ArrowLeft size={20} />

          Back To Home

        </Link>

      </div>

    </main>

  );

}

export default NotFound;