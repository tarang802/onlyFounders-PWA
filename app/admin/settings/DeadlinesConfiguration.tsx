"use client";

import { useState } from "react";
import { ChevronLeft, Clock, Clock2 } from "lucide-react";
import { Toggle } from "./Toggle";
import { Checkbox } from "./Checkbox";
import { TimeInput } from "./TimeInput";
import { Slider } from "./Slider";
import { NumberInput } from "./NumberInput";

export function DeadlinesConfiguration() {
  const [enforceHardStop, setEnforceHardStop] = useState(true);
  const [defaultSubmissionTime, setDefaultSubmissionTime] = useState("11:59");
  const [allowLateSubmissions, setAllowLateSubmissions] = useState(false);
  const [graceWindow, setGraceWindow] = useState(12);
  const [penaltyDeduction, setPenaltyDeduction] = useState(10);
  const [remind24h, setRemind24h] = useState(true);
  const [remind1h, setRemind1h] = useState(false);
  const [pushNotifications, setPushNotifications] = useState(true);

  const handleSave = () => {
    console.log({
      enforceHardStop,
      defaultSubmissionTime,
      allowLateSubmissions,
      graceWindow,
      penaltyDeduction,
      remind24h,
      remind1h,
      pushNotifications,
    });
  };

  return (
    <div className="min-h-screen bg-background font-sans text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className="flex items-center justify-between gap-2 px-3 py-3 sm:px-6 sm:py-5 sm:gap-4">
          <button className="flex-shrink-0 p-1 text-white transition-colors hover:text-primary">
            <ChevronLeft className="h-5 w-5 sm:h-7 sm:w-7" />
          </button>
          <h1 className="flex-1 text-center font-serif text-xl font-semibold sm:text-3xl">
            Deadlines Configuration
          </h1>
          <button
            onClick={handleSave}
            className="flex-shrink-0 px-2 py-2 text-xs font-semibold text-primary transition-colors hover:text-yellow-400 sm:px-4 sm:text-base"
          >
            Save
          </button>
        </div>
      </header>

      {/* Content */}
      <main className="mx-auto max-w-2xl space-y-4 px-3 py-4 sm:space-y-8 sm:px-6 sm:py-8">
        {/* Global Parameters Section */}
        <section>
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400 sm:mb-4 sm:text-sm">
            Global Parameters
          </h2>
          <div className="space-y-0 overflow-hidden rounded-sm border border-border bg-surface/50">
            {/* Enforce Hard Stop */}
            <div className="flex flex-col gap-3 border-b border-border px-3 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5">
              <div className="flex-1">
                <h3 className="text-sm font-semibold sm:text-lg">Enforce Hard Stop</h3>
                <p className="mt-1 text-xs leading-tight text-gray-400">
                  Students cannot submit after deadline
                </p>
              </div>
              <div className="flex justify-end">
                <Toggle checked={enforceHardStop} onChange={setEnforceHardStop} />
              </div>
            </div>

            {/* Default Submission Time */}
            <div className="flex flex-col gap-3 px-3 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5">
              <h3 className="text-sm font-semibold sm:text-lg">Default Submission Time</h3>
              <div className="flex items-center justify-end gap-2 sm:gap-3">
                <span className="text-base font-semibold text-primary sm:text-xl">
                  {defaultSubmissionTime}
                </span>
                <TimeInput value={defaultSubmissionTime} onChange={setDefaultSubmissionTime} />
              </div>
            </div>
          </div>
        </section>

        {/* Grace Periods Section */}
        <section>
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400 sm:mb-4 sm:text-sm">
            Grace Periods
          </h2>
          <div className="space-y-0 overflow-hidden rounded-sm border border-border bg-surface/50">
            {/* Allow Late Submissions */}
            <div className="flex items-center justify-between border-b border-border px-3 py-3 sm:px-6 sm:py-5">
              <h3 className="text-sm font-semibold sm:text-lg">Allow Late Submissions</h3>
              <Toggle checked={allowLateSubmissions} onChange={setAllowLateSubmissions} />
            </div>

            {/* Grace Window */}
            <div className="border-b border-border px-3 py-3 sm:px-6 sm:py-5">
              <div className="mb-4 flex flex-col gap-3 sm:mb-6 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                <h3 className="text-sm font-semibold sm:text-lg">Grace Window</h3>
                <span className="text-base font-semibold text-primary sm:text-lg">
                  {graceWindow}h
                </span>
              </div>
              <Slider value={graceWindow} onChange={setGraceWindow} min={0} max={48} step={1} />
            </div>

            {/* Late Penalty Deduction */}
            <div className="flex flex-col gap-3 px-3 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5">
              <h3 className="text-sm font-semibold sm:text-lg">Late Penalty Deduction</h3>
              <NumberInput
                value={penaltyDeduction}
                onChange={setPenaltyDeduction}
                suffix="%"
                min={0}
                max={100}
              />
            </div>
          </div>
        </section>

        {/* Notifications Section */}
        <section>
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400 sm:mb-4 sm:text-sm">
            Notifications
          </h2>
          <div className="space-y-0 overflow-hidden rounded-sm border border-border bg-surface/50">
            {/* Remind 24h before */}
            <div className="flex items-center justify-between border-b border-border px-3 py-3 sm:px-6 sm:py-5">
              <h3 className="text-sm font-semibold sm:text-lg">Remind 24h before</h3>
              <Checkbox checked={remind24h} onChange={setRemind24h} />
            </div>

            {/* Remind 1h before */}
            <div className="flex items-center justify-between border-b border-border px-3 py-3 sm:px-6 sm:py-5">
              <h3 className="text-sm font-semibold sm:text-lg">Remind 1h before</h3>
              <Checkbox checked={remind1h} onChange={setRemind1h} />
            </div>

            {/* Push to Students */}
            <div className="flex flex-col gap-3 px-3 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5">
              <div className="flex-1">
                <h3 className="text-sm font-semibold sm:text-lg">Push to Students</h3>
                <p className="mt-1 text-xs leading-tight text-gray-400">
                  Send mobile push notifications
                </p>
              </div>
              <div className="flex justify-end">
                <Toggle checked={pushNotifications} onChange={setPushNotifications} />
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

