export default function SuperAdminCollegesPage() {
  return (
    <div className="min-h-screen bg-black text-white px-4 py-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">Welcome back, Admin</h1>
        <p className="text-sm text-gray-400">
          Here's what's happening today.
        </p>
      </div>

      {/* Search */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search colleges, admins..."
          className="w-full rounded-xl bg-gray-900 px-4 py-3 text-sm outline-none placeholder:text-gray-500"
        />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="rounded-2xl bg-gray-900 p-4">
          <p className="text-sm text-gray-400">Onboarded</p>
          <p className="text-2xl font-bold">142</p>
          <span className="text-xs text-green-400">+12%</span>
        </div>

        <div className="rounded-2xl bg-gray-900 p-4">
          <p className="text-sm text-gray-400">Active Students</p>
          <p className="text-2xl font-bold">15.4k</p>
          <span className="text-xs text-green-400">+5.2%</span>
        </div>
      </div>

      {/* Manage Colleges */}
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold">Manage Colleges</h2>
        <button className="text-sm text-green-400">VIEW ALL</button>
      </div>

      {/* College List */}
      <div className="space-y-3">
        <CollegeCard
          name="Harvard University"
          users="1,204 users"
          location="Cambridge, MA"
          status="Active"
          statusColor="bg-green-500"
        />

        <CollegeCard
          name="Stanford University"
          users="980 users"
          location="Stanford, CA"
          status="Active"
          statusColor="bg-green-500"
        />

        <CollegeCard
          name="MIT"
          users="45 users"
          location="Cambridge, MA"
          status="Onboarding"
          statusColor="bg-yellow-500"
        />

        <CollegeCard
          name="Berkeley"
          users="0 users"
          location="Berkeley, CA"
          status="Pending"
          statusColor="bg-gray-500"
        />
      </div>

      {/* Bottom Actions */}
      <div className="mt-10 grid grid-cols-2 gap-4">
        <button className="rounded-2xl bg-gray-900 py-4 text-sm">
          Invite Admin
        </button>
        <button className="rounded-2xl bg-gray-900 py-4 text-sm">
          Review Flags
        </button>
      </div>
    </div>
  );
}

/* Reusable Card Component */
function CollegeCard({
  name,
  users,
  location,
  status,
  statusColor,
}: {
  name: string;
  users: string;
  location: string;
  status: string;
  statusColor: string;
}) {
  return (
    <div className="flex items-center justify-between rounded-2xl bg-gray-900 p-4">
      <div>
        <p className="font-medium">{name}</p>
        <p className="text-xs text-gray-400">
          {users} • {location}
        </p>
      </div>
      <span
        className={`rounded-full px-3 py-1 text-xs text-black ${statusColor}`}
      >
        {status}
      </span>
    </div>
  );
}
