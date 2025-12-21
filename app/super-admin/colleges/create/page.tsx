"use client";

import { useState } from "react";

export default function CreateCollegePage() {
    const [formData, setFormData] = useState({
        collegeName: "",
        adminUsername: "",
        adminPassword: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Creating college with:", formData);
        // Add logic to save to DB
        alert("College Admin Created (Simulated)");
    };

    return (
        <div className="flex min-h-screen flex-col items-center justify-center p-24">
            <h1 className="text-4xl font-bold mb-8">Create New College Admin</h1>

            <form onSubmit={handleSubmit} className="w-full max-w-md flex flex-col gap-4">
                <label className="flex flex-col gap-1">
                    <span className="font-semibold">College Name</span>
                    <input
                        type="text"
                        name="collegeName"
                        value={formData.collegeName}
                        onChange={handleChange}
                        className="p-2 border rounded text-black"
                        placeholder="e.g. Springfield University"
                        required
                    />
                </label>

                <label className="flex flex-col gap-1">
                    <span className="font-semibold">Admin Username</span>
                    <input
                        type="text"
                        name="adminUsername"
                        value={formData.adminUsername}
                        onChange={handleChange}
                        className="p-2 border rounded text-black"
                        placeholder="admin_springfield"
                        required
                    />
                </label>

                <label className="flex flex-col gap-1">
                    <span className="font-semibold">Admin Password</span>
                    <input
                        type="password"
                        name="adminPassword"
                        value={formData.adminPassword}
                        onChange={handleChange}
                        className="p-2 border rounded text-black"
                        placeholder="********"
                        required
                    />
                </label>

                <button
                    type="submit"
                    className="mt-4 bg-blue-600 text-white font-bold py-2 px-4 rounded hover:bg-blue-700 transition"
                >
                    Create College & Admin
                </button>
            </form>
        </div>
    );
}
