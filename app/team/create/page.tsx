export default function TeamCreatePage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6 text-white">
      
      <div className="w-full max-w-md bg-surface border border-border p-8">
        
        <h1 className="text-2xl font-serif text-primary mb-4 text-center">
          Create Your Team
        </h1>

        <p className="text-gray-400 text-center mb-6">
          Enter your team details below
        </p>

        <form className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Team Name"
            className="p-3 bg-background border border-border text-white outline-none focus:border-primary"
          />

          <input
            type="text"
            placeholder="Your Name"
            className="p-3 bg-background border border-border text-white outline-none focus:border-primary"
          />

          <button
            type="button"
            className="bg-primary text-black py-3 font-medium rounded-sm mt-2"
          >
            Create Team
          </button>
        </form>

      </div>
    </div>
  );
}
