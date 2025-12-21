import Link from "next/link";

export default function SuperAdminDashboard() {
    return (
        <div className="flex min-h-screen flex-col items-center p-24">
            <h1 className="text-4xl font-bold mb-8">Super Admin Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
                <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
                    <h2 className="text-2xl font-semibold mb-2">Manage Colleges</h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">View and manage all registered colleges.</p>
                    <Link
                        href="/super-admin/colleges"
                        className="inline-block bg-blue-600 text-white font-bold py-2 px-4 rounded hover:bg-blue-700 transition"
                    >
                        Go to Colleges
                    </Link>
                </div>

                <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
                    <h2 className="text-2xl font-semibold mb-2">Create College</h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">Onboard a new college and assign admin.</p>
                    <Link
                        href="/super-admin/colleges/create"
                        className="inline-block bg-green-600 text-white font-bold py-2 px-4 rounded hover:bg-green-700 transition"
                    >
                        Create New College
                    </Link>
                </div>
            </div>
        </div>
    );
}
