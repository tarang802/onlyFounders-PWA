"use client";

import React, { useState } from 'react';
import { Eye, EyeOff, ChevronDown } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [institution, setInstitution] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showInstitutions, setShowInstitutions] = useState(false);

  const institutions = [
    'Harvard University',
    'Stanford University',
    'MIT',
    'Yale University',
    'Princeton University',
    'Oxford University',
    'Cambridge University'
  ];

  const handleSubmit = () => {
    console.log('Login attempt:', { email, password, institution });
    alert('Login functionality would be implemented here');
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Login Card */}
        <div className="bg-zinc-900 rounded-lg p-8 shadow-2xl">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <img src="/only-founders-logo.png" alt="OnlyFounders Logo" className="h-20 w-auto" />
          </div>

          {/* Title */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-light text-white mb-2">
              Login
            </h1>
            <p className="text-gray-500 text-sm tracking-widest uppercase">
              The Exclusive Network
            </p>
          </div>

          {/* Form */}
          <div className="space-y-6">
            {/* Email Input */}
            <div>
              <input
                type="email"
                placeholder="EMAIL ADDRESS"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent border-b border-gray-700 text-white placeholder-gray-600 py-3 px-0 focus:outline-none focus:border-teal-600 transition-colors text-sm tracking-wide"
              />
            </div>

            {/* Password Input */}
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="PASSWORD"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent border-b border-gray-700 text-white placeholder-gray-600 py-3 px-0 pr-10 focus:outline-none focus:border-teal-600 transition-colors text-sm tracking-wide"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-400"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>

            {/* Institution Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowInstitutions(!showInstitutions)}
                className="w-full bg-transparent border-b border-gray-700 text-left py-3 px-0 pr-10 focus:outline-none focus:border-teal-600 transition-colors text-sm tracking-wide flex items-center justify-between"
              >
                <span className={institution ? 'text-white' : 'text-gray-600'}>
                  {institution || 'Select Institution'}
                </span>
                <ChevronDown className={`w-5 h-5 text-gray-500 transition-transform ${showInstitutions ? 'rotate-180' : ''}`} />
              </button>
              
              {showInstitutions && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-zinc-800 rounded-lg shadow-xl max-h-48 overflow-y-auto z-10">
                  {institutions.map((inst) => (
                    <button
                      key={inst}
                      type="button"
                      onClick={() => {
                        setInstitution(inst);
                        setShowInstitutions(false);
                      }}
                      className="w-full text-left px-4 py-3 text-sm text-gray-300 hover:bg-zinc-700 transition-colors"
                    >
                      {inst}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-4 rounded transition-colors uppercase tracking-wider text-sm mt-8"
            >
              Enter Lounge
            </button>

            {/* Footer Links */}
            <div className="flex justify-between items-center text-xs text-gray-500 mt-6">
              <button
                type="button"
                onClick={() => alert('Password recovery would be implemented here')}
                className="hover:text-gray-400 transition-colors uppercase tracking-wide"
              >
                Forgot Password?
              </button>
              <button
                type="button"
                onClick={() => {window.location.href = '/auth/register';}}
                className="hover:text-gray-400 transition-colors uppercase tracking-wide"
              >
                New? Create Account
              </button>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center mt-6 text-xs text-gray-600 tracking-widest">
          © 2026 ONLYFOUNDERS
        </div>
      </div>
    </div>
  );
}