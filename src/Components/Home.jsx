import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

import {
  Compass,
  Users,
  MessageCircle,
  Code2,
  ArrowRight,
  Search,
  Sparkles,
  UserRound,
  CheckCircle2,
  Globe,
  Layers3,
  Zap,
} from "lucide-react";

import { BASE_URL } from "../utils/constants";

const techStack = [
  "React",
  "Node.js",
  "TypeScript",
  "Python",
  "MongoDB",
  "Next.js",
];

const features = [
  {
    icon: Compass,
    title: "Discover developers",
    description:
      "Find developers based on their skills, technologies, and interests.",
  },
  {
    icon: Users,
    title: "Build connections",
    description:
      "Connect with like-minded developers and expand your professional network.",
  },
  {
    icon: MessageCircle,
    title: "Start conversations",
    description:
      "Chat with your connections, exchange ideas, and explore opportunities.",
  },
];

const steps = [
  {
    number: "01",
    title: "Create your profile",
    description:
      "Showcase your skills, education, experience, and the technologies you work with.",
    icon: UserRound,
  },
  {
    number: "02",
    title: "Discover developers",
    description:
      "Explore developers and find people with complementary technical interests.",
    icon: Search,
  },
  {
    number: "03",
    title: "Build connections",
    description: "Send connection requests and grow your developer network.",
    icon: Users,
  },
  {
    number: "04",
    title: "Start collaborating",
    description: "Chat, share ideas, and explore opportunities together.",
    icon: MessageCircle,
  },
];

function ProductPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[550px]">
      {/* Decorative background */}
      <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full bg-blue-200/50 blur-3xl" />
      <div className="absolute -bottom-10 -left-10 h-52 w-52 rounded-full bg-indigo-100 blur-3xl" />

      {/* Main product window */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-blue-900/10">
        {/* Window header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
              <Code2 size={17} className="text-white" />
            </div>

            <span className="font-bold tracking-tight text-slate-900">
              CodeCircle<span className="text-blue-600">.</span>
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-red-400" />
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
          </div>
        </div>

        <div className="grid min-h-[350px] grid-cols-[125px_1fr] sm:grid-cols-[155px_1fr]">
          {/* Sidebar */}
          <div className="border-r border-slate-100 bg-slate-50/70 p-3 sm:p-4">
            <p className="mb-4 px-2 text-[9px] font-bold uppercase tracking-widest text-slate-400 sm:text-[10px]">
              Workspace
            </p>

            <div className="space-y-2">
              {[
                { icon: Compass, label: "Discover", active: true },
                { icon: Users, label: "Connections" },
                { icon: MessageCircle, label: "Messages" },
              ].map(({ icon: Icon, label, active }) => (
                <div
                  key={label}
                  className={`flex items-center gap-2 rounded-lg px-2 py-2 text-[10px] font-medium sm:gap-3 sm:px-3 sm:text-xs ${
                    active ? "bg-blue-100 text-blue-700" : "text-slate-500"
                  }`}
                >
                  <Icon size={15} />
                  <span>{label}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 rounded-xl border border-blue-100 bg-white p-2.5 sm:p-3">
              <div className="mb-2 flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                <Sparkles size={15} />
              </div>

              <p className="text-[9px] font-semibold text-slate-800 sm:text-[10px]">
                Grow together
              </p>

              <p className="mt-1 text-[8px] leading-4 text-slate-400 sm:text-[9px]">
                Connect with the developer community.
              </p>
            </div>
          </div>

          {/* Main preview */}
          <div className="min-w-0 p-3 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-sm font-bold text-slate-900 sm:text-base">
                  Discover developers
                </p>
                <p className="mt-1 text-[9px] text-slate-400 sm:text-[11px]">
                  Find people who share your interests.
                </p>
              </div>

              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                <Compass size={16} />
              </div>
            </div>

            {/* Search preview */}
            <div className="mt-5 flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2.5">
              <Search size={14} className="shrink-0 text-slate-400" />
              <span className="truncate text-[10px] text-slate-400">
                Search by name or technology...
              </span>
            </div>

            {/* Technology filters */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {["React", "Node.js", "MongoDB", "TypeScript"].map(
                (tech, index) => (
                  <span
                    key={tech}
                    className={`rounded-full px-2.5 py-1 text-[9px] font-medium sm:text-[10px] ${
                      index === 0
                        ? "bg-blue-600 text-white"
                        : "border border-slate-200 bg-white text-slate-500"
                    }`}
                  >
                    {tech}
                  </span>
                ),
              )}
            </div>

            {/* Illustrative profile cards */}
            <div className="mt-5 space-y-3">
              {[
                {
                  role: "Frontend development",
                  skills: ["React", "TypeScript"],
                  icon: Code2,
                },
                {
                  role: "Backend development",
                  skills: ["Node.js", "MongoDB"],
                  icon: Layers3,
                },
              ].map(({ role, skills, icon: Icon }) => (
                <div
                  key={role}
                  className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 p-3 transition hover:border-blue-200 hover:shadow-sm"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                      <Icon size={17} />
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-[10px] font-semibold text-slate-800 sm:text-xs">
                        {role}
                      </p>

                      <div className="mt-1 flex flex-wrap gap-1">
                        {skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded bg-slate-100 px-1.5 py-0.5 text-[8px] text-slate-500 sm:text-[9px]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <ArrowRight size={15} className="shrink-0 text-slate-400" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/70 px-4 py-3">
          <div className="flex items-center gap-2">
            <CheckCircle2 size={13} className="text-emerald-500" />
            <span className="text-[9px] font-medium text-slate-500">
              Your developer network starts here
            </span>
          </div>

          <span className="text-[9px] font-semibold text-blue-600">
            Explore <ArrowRight size={11} className="ml-1 inline" />
          </span>
        </div>
      </div>

      {/* Floating technology card (kept inside the container on small screens) */}
      <div className="absolute -right-3 top-1/3 hidden rounded-xl border border-slate-100 bg-white p-3 shadow-xl sm:block xl:-right-6">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
            <Code2 size={17} />
          </div>

          <div>
            <p className="text-[10px] font-bold text-slate-800">
              Developer community
            </p>
            <p className="text-[9px] text-slate-400">
              Built around shared interests
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const navigate = useNavigate();
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const checkAuth = async () => {
      try {
        await axios.get(`${BASE_URL}/profile/view`, {
          withCredentials: true,
        });

        if (isMounted) {
          navigate("/feed", { replace: true });
        }
      } catch {
        if (isMounted) {
          setCheckingAuth(false);
        }
      }
    };

    checkAuth();

    return () => {
      isMounted = false;
    };
  }, [navigate]);

  if (checkingAuth) {
    return (
      <div className="flex min-h-[calc(100dvh-var(--nav-h))] items-center justify-center bg-white">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
      </div>
    );
  }

  return (
    <div className="w-full overflow-x-hidden bg-white">
      {/* Hero */}
      <section className="relative px-5 pb-16 pt-10 sm:px-8 sm:pt-14 lg:pb-24 lg:pt-16">
        {/* Background decoration */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -left-40 -top-40 h-[450px] w-[450px] rounded-full bg-blue-100/60 blur-3xl" />
          <div className="absolute -right-40 top-20 h-[450px] w-[450px] rounded-full bg-indigo-100/50 blur-3xl" />
        </div>

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-2 xl:gap-16">
          {/* Hero content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3.5 py-1.5">
              <span className="h-2 w-2 rounded-full bg-blue-600" />
              <span className="text-xs font-semibold text-blue-700">
                A community built for developers
              </span>
            </div>

            <h1 className="mx-auto mt-7 max-w-2xl text-4xl font-bold leading-[1.12] tracking-tight text-slate-950 sm:text-5xl xl:text-6xl lg:mx-0">
              Your next developer connection starts{" "}
              <span className="text-blue-600">here.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-slate-500 sm:text-lg lg:mx-0">
              Discover developers, connect with people who share your interests,
              exchange ideas, and build meaningful professional relationships.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              <Link
                to="/signup"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700"
              >
                Get started
                <ArrowRight size={17} />
              </Link>

              <Link
                to="/login"
                className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-7 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
              >
                Explore your account
              </Link>
            </div>

            <div className="mt-10">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">
                Connect across technologies
              </p>

              <div className="mt-4 flex flex-wrap justify-center gap-2 lg:justify-start">
                {techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:border-blue-200 hover:text-blue-600"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Product preview */}
          <div className="relative mt-4 lg:mt-0">
            <ProductPreview />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-y border-slate-100 bg-slate-50/70 px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
              What you can do
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              More than just another developer platform.
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-500 sm:text-base">
              A place to discover people, build professional relationships, and
              grow alongside the developer community.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {features.map(({ icon: Icon, title, description }, index) => (
              <div
                key={title}
                className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                  <Icon size={22} />
                </div>

                <p className="mt-7 text-xs font-semibold text-blue-600">
                  0{index + 1}
                </p>

                <h3 className="mt-2 text-lg font-bold text-slate-900">
                  {title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
              Simple process
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              From developer to community.
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
              Start with your profile and take the first step towards meaningful
              developer connections.
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ number, title, description, icon: Icon }) => (
              <div key={number} className="relative">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600">
                  <Icon size={21} />
                </div>

                <p className="mt-5 text-xs font-bold tracking-widest text-blue-600">
                  STEP {number}
                </p>

                <h3 className="mt-2 text-base font-bold text-slate-900">
                  {title}
                </h3>

                <p className="mt-2 text-sm leading-7 text-slate-500">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-5 pb-16 sm:px-8 lg:pb-24">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-slate-950 px-6 py-14 text-center sm:px-12 lg:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            <div className="absolute -right-20 -top-40 h-96 w-96 rounded-full bg-blue-600/30 blur-3xl" />
            <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl" />
          </div>

          <div className="relative z-10 mx-auto max-w-2xl">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-blue-300">
              <Zap size={23} />
            </div>

            <p className="mt-6 text-xs font-bold uppercase tracking-widest text-blue-300">
              Your community awaits
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Good things happen when developers connect.
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-300 sm:text-base">
              Create your profile, discover developers, and start building
              connections that matter.
            </p>

            <Link
              to="/signup"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-500"
            >
              Join CodeCircle
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          <Link
            to="/"
            className="text-lg font-bold tracking-tight text-slate-900"
          >
            CodeCircle<span className="text-blue-600">.</span>
          </Link>

          <p className="text-center text-xs text-slate-400">
            Built for developers who believe in growing together.
          </p>

          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Globe size={14} />
            Developer community
          </div>
        </div>
      </footer>
    </div>
  );
}