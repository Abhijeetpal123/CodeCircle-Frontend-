import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Eye,
  EyeOff,
  AlertCircle,
  Loader2,
  Code2,
  Users,
  MessageCircle,
  ArrowRight,
} from "lucide-react";

import useSignup from "../hooks/useSignup";

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 disabled:opacity-50";

export default function Signup() {
  const [showPassword, setShowPassword] = useState(false);

  const { formData, isSubmitting, error, handleChange, handleSubmit } =
    useSignup();

  return (
    <div className="grid min-h-[calc(100dvh-var(--nav-h))] w-full bg-white lg:grid-cols-2">
      {/* Left section */}
      <section className="relative hidden gap-10 overflow-hidden bg-slate-950 px-12 py-12 lg:flex lg:flex-col lg:justify-between xl:px-20">
        {/* Background decoration */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-600/30 blur-3xl" />
          <div className="absolute -bottom-40 -left-20 h-[500px] w-[500px] rounded-full bg-indigo-600/20 blur-3xl" />

          <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,0.4)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.4)_1px,transparent_1px)] [background-size:48px_48px]" />
        </div>

        {/* Brand */}
        <Link
          to="/"
          className="relative z-10 flex w-fit items-center gap-2 text-2xl font-bold tracking-tight text-white"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600">
            <Code2 size={20} />
          </span>
          <span>
            CodeCircle<span className="text-blue-400">.</span>
          </span>
        </Link>

        {/* Main content */}
        <div className="relative z-10 max-w-lg">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-blue-300">
            <span className="h-2 w-2 rounded-full bg-blue-400" />
            START YOUR DEVELOPER JOURNEY
          </div>

          <h2 className="text-4xl font-bold leading-tight tracking-tight text-white xl:text-5xl">
            Great things happen when developers connect.
          </h2>

          <p className="mt-6 max-w-md text-base leading-8 text-slate-400">
            Build your developer profile, discover people with similar
            interests, and become part of a growing community.
          </p>

          {/* Feature cards */}
          <div className="mt-10 space-y-4">
            {[
              {
                icon: Code2,
                title: "Showcase your skills",
                description: "Let others discover what you build.",
              },
              {
                icon: Users,
                title: "Meet like-minded people",
                description: "Find developers who share your interests.",
              },
              {
                icon: MessageCircle,
                title: "Start meaningful conversations",
                description: "Share ideas and learn together.",
              },
            ].map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
                  <Icon size={21} />
                </div>

                <div>
                  <p className="text-sm font-semibold text-white">{title}</p>
                  <p className="mt-1 text-xs text-slate-400">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="relative z-10 text-xs text-slate-500">
          Your next connection starts with a single step.
        </p>
      </section>

      {/* Right section */}
      <section className="flex items-center justify-center px-5 py-10 sm:px-10">
        <div className="w-full max-w-md">
          <div>
            <p className="text-sm font-semibold text-blue-600">
              JOIN THE COMMUNITY
            </p>

            <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Create your account
            </h1>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              Join CodeCircle and start building meaningful developer
              connections.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="mt-6 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-7 space-y-4" noValidate>
            <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 min-[420px]:gap-3">
              <label
                htmlFor="firstName"
                className="flex flex-col gap-2 text-sm font-semibold text-slate-700"
              >
                First name
                <input
                  id="firstName"
                  type="text"
                  required
                  autoComplete="given-name"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  placeholder="First name"
                  className={inputClass}
                />
              </label>

              <label
                htmlFor="lastName"
                className="flex flex-col gap-2 text-sm font-semibold text-slate-700"
              >
                Last name
                <input
                  id="lastName"
                  type="text"
                  required
                  autoComplete="family-name"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  placeholder="Last name"
                  className={inputClass}
                />
              </label>
            </div>

            <label
              htmlFor="emailID"
              className="flex flex-col gap-2 text-sm font-semibold text-slate-700"
            >
              Email address
              <input
                id="emailID"
                type="email"
                required
                autoComplete="email"
                name="emailID"
                value={formData.emailID}
                onChange={handleChange}
                disabled={isSubmitting}
                placeholder="you@example.com"
                className={inputClass}
              />
            </label>

            <label
              htmlFor="passWord"
              className="flex flex-col gap-2 text-sm font-semibold text-slate-700"
            >
              Password

              <div className="relative">
                <input
                  id="passWord"
                  type={showPassword ? "text" : "password"}
                  required
                  minLength={8}
                  autoComplete="new-password"
                  name="passWord"
                  value={formData.passWord}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  placeholder="Create a password"
                  className={`${inputClass} pr-12`}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((show) => !show)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-blue-600"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              <span className="text-xs font-normal text-slate-400">
                Use at least 8 characters.
              </span>
            </label>

            <label
              htmlFor="confirmPassword"
              className="flex flex-col gap-2 text-sm font-semibold text-slate-700"
            >
              Confirm password
              <input
                id="confirmPassword"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="new-password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                disabled={isSubmitting}
                placeholder="Confirm your password"
                className={inputClass}
              />
            </label>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-500/20 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Creating account...
                </>
              ) : (
                <>
                  Create your account
                  <ArrowRight size={17} />
                </>
              )}
            </button>
          </form>

          <p className="mt-7 text-center text-sm text-slate-500">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-blue-600 transition hover:text-blue-700"
            >
              Login
            </Link>
          </p>

          <div className="mt-10 border-t border-slate-100 pt-6 text-center">
            <p className="text-xs text-slate-400">
              © {new Date().getFullYear()} CodeCircle. Built for developers.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}