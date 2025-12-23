import Link from "next/link";
import Image from "next/image";
import { ArrowRight, GraduationCap } from "lucide-react";

export default function JoinTeamPage() {
  return (
    <main
      className="
        min-h-screen flex flex-col items-center px-4
        bg-gradient-to-b
        from-primary/5
        via-background
        to-red-900/10
      "
    >
      {/*Logo*/}
      <section className="mt-14 flex justify-center">
        <Image
          src="/only-founders-logo.png"
          alt="Only Founders"
          width={260}
          height={80}
          priority
          className="object-contain"
        />
      </section>

      {/*Heading*/}
      <section className="mt-12 text-center">
        <h2 className="font-serif text-3xl">
          Join Your Team
        </h2>
        <p className="mt-4 text-muted font-sans text-sm leading-relaxed max-w-sm mx-auto">
          Enter the exclusive 6-character access code provided by your squad leader.
        </p>
      </section>

      {/*Card*/}
      <section className="mt-12 w-full max-w-md bg-surface border border-border">
        {/*Gold strip*/}
        <div className="h-[2px] bg-primary" />

        <div className="px-6 py-8">
          {/* Code placeholders */}
          <div className="flex justify-between mb-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="
                  w-10 h-12
                  border-b border-border
                  flex items-center justify-center
                  text-muted font-sans text-lg
                "
              >
                —
              </div>
            ))}
          </div>

          {/* Divider */}
          <div className="border-t border-border mb-6" />

          {/* Colleges */}
          <div className="flex items-center justify-center gap-3">
            <GraduationCap
              size={14}
              strokeWidth={2}
              className="text-primary"
            />
            <p className="text-[10px] text-muted/70 tracking-[0.3em] uppercase font-sans">
              IIT Delhi • BITS Pilani • IIT Bombay
            </p>
          </div>

          
          <button
            type="button"
            className="
              mt-8 w-full
              bg-primary text-primary-foreground
              font-sans font-semibold
              py-3.5
              rounded-sm
              flex items-center justify-center gap-3
              hover:bg-primary/90
              transition-colors
            "
          >
            ENTER DASHBOARD
            <ArrowRight size={18} />
          </button>
        </div>
      </section>

      
      <section className="mt-12 text-center">
        <p className="text-muted font-sans text-sm">
          Starting a new venture?
        </p>
        <Link
          href="/team/create"
          className="mt-1 inline-block text-primary font-sans text-sm underline underline-offset-4"
        >
          Create a Team instead
        </Link>
      </section>

      {/* Footer */}
      <footer className="mt-auto w-full max-w-md pt-10 pb-6 flex items-center gap-3 text-xs font-sans text-muted/50">
        <span className="flex-1 border-t border-border/60" />
        © 2026 ONLYFOUNDERS
        <span className="flex-1 border-t border-border/60" />
      </footer>
    </main>
  );
}
