/* Landing Page - Migration Analyst Agent */
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function HomePage() {
  return (
    <main className="min-h-dvh w-full">
      <header className="border-b border-border">
        <div className="mx-auto max-w-6xl flex items-center justify-between h-20">
          <div className="flex items-center h-full">
            <Link href="/" className="flex items-center cursor-pointer">
              <Image
                src="/Genpact-Logo.png"
                alt="Genpact Logo"
                width={250}
                height={150}
                className="pl-6 mx-auto cursor-pointer"
              />
            </Link>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#how-it-works" className="hover:text-foreground cursor-pointer">
              How it works
            </a>
            <a href="#contact" className="hover:text-foreground cursor-pointer">
              Contact
            </a>
            <Link href="/assessment/applications">
              <Button size="sm" className="cursor-pointer">Start Assessment</Button>
            </Link>
          </nav>
        </div>
        <div aria-hidden className="h-1 w-full bg-accent/30" />
      </header>

      <section className="min-h-screen flex items-center">
        <div className="grid lg:grid-cols-2 w-full h-full">
          {/* Left half - text content */}
          <div className="w-3/4 space-y-6 m-auto box-border">
            <h1 className="text-balance text-4xl font-bold tracking-tight md:text-5xl">
              Build actionable migration blueprints with confidence
            </h1>
            <p className="text-pretty text-muted-foreground md:text-lg">
              Migration Analyst Agent analyzes your current landscape to size
              platforms, optimize costs, and plan capacity—turning complex
              portfolios into clear, staged roadmaps.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/assessment/applications">
                <Button size="lg" className="cursor-pointer">Start Assessment</Button>
              </Link>
              <a href="#features">
                <Button size="lg" variant="secondary" className="cursor-pointer">
                  Learn More
                </Button>
              </a>
            </div>
            <dl className="grid grid-cols-3 gap-4 pt-4">
              <div>
                <dt className="text-xs text-muted-foreground">
                  Blueprint Phases
                </dt>
                <dd className="text-2xl font-semibold">4+</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">
                  Indicative Accuracy
                </dt>
                <dd className="text-2xl font-semibold">±15%</dd>
              </div>
            </dl>
          </div>

          {/* Right half - full-height image */}
          <div className="relative w-full h-screen">
            <Image
              src="/hero.jpg"
              alt="Illustration of a migration blueprint with phases"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      <section id="how-it-works" className="mx-auto mt-20 max-w-6xl px-6 pb-16">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Discover",
              desc: "Capture applications, dependencies, and infrastructure baselines.",
              img: "/application-discovery-diagram.jpg",
            },
            {
              title: "Estimate",
              desc: "Dimension effort, duration, and indicative cost across phases.",
              img: "/estimation-chart-bars.jpg",
            },
            {
              title: "Plan",
              desc: "Phase the migration with clear owners and risk controls.",
              img: "/phased-plan-timeline.jpg",
            },
          ].map((f) => (
            <Card key={f.title} className="bg-card">
              <CardContent className="p-6">
                <Image
                  src={f.img || "/placeholder.svg"}
                  alt={`${f.title} illustration`}
                  width={400}
                  height={250}
                  className="rounded mb-4 w-full h-auto"
                />
                <div className="text-lg font-medium">{f.title}</div>
                <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-6 items-center">
          {Array.from({ length: 6 }).map((_, i) => (
            <Image
              key={i}
              src="/generic-brand-logo.png"
              alt="Partner brand logo"
              width={120}
              height={60}
              className="opacity-70 hover:opacity-100 transition mx-auto"
            />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="rounded-lg border border-border bg-primary text-primary-foreground px-6 py-8 md:px-10 md:py-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="text-pretty">
              <h2 className="text-2xl font-semibold">
                Ready to map your migration?
              </h2>
              <p className="text-sm opacity-90">
                Start the assessment and receive an indicative blueprint in
                minutes.
              </p>
            </div>
            <Link href="/assessment/applications">
              <Button size="lg" className="cursor-pointer" variant="secondary">
                Start Assessment
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <footer id="contact" className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-10 text-sm text-muted-foreground">
          © {new Date().getFullYear()} Genpact. All rights
          reserved.
        </div>
      </footer>
    </main>
  );
}
