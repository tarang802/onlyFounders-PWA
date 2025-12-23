import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-white flex flex-col items-center justify-center px-6">
      
      <h1 className="text-4xl md:text-6xl font-serif text-primary mb-6 text-center">
        Where College Hackathons Become Legends
      </h1>

      <p className="text-lg md:text-xl text-gray-400 max-w-2xl text-center">
        OnlyFounders is a premium platform where colleges host internal hackathons
        and the best teams rise to a national main event.
      </p>

      <div className="mt-10 flex gap-4">
        <Link href="/team/create">
          <button className="bg-primary text-black px-6 py-3 rounded-sm font-medium">
            Create Team
          </button>
        </Link>

        <button className="border border-border px-6 py-3 rounded-sm">
          Login
        </button>
      </div>

    </div>
  );
}
