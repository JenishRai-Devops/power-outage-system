import React from 'react';
import { IoShieldCheckmarkOutline, IoGitMergeOutline, IoSpeedometerOutline, IoPeopleOutline } from 'react-icons/io5';

export default function About() {
  const values = [
    {
      title: "Safety First",
      desc: "Protecting citizens and repair crews by implementing stringent isolation and earthing protocols before dispatch.",
      icon: IoShieldCheckmarkOutline,
      color: "text-red-650 bg-red-50 dark:bg-red-950/20"
    },
    {
      title: "Grid Modernization",
      desc: "Deploying ring-main systems and sub-station automation to enable smart routing and swift fault isolation.",
      icon: IoGitMergeOutline,
      color: "text-primary-600 bg-primary-50 dark:bg-primary-950/20"
    },
    {
      title: "Swift Response",
      desc: "Simulating grid breakdowns and managing active standby crews 24/7 to hit aggressive restoration deadlines.",
      icon: IoSpeedometerOutline,
      color: "text-orange-600 bg-orange-50 dark:bg-orange-950/20"
    },
    {
      title: "Community Outreach",
      desc: "Disseminating scheduled maintenance details ahead of time so households and businesses can adjust.",
      icon: IoPeopleOutline,
      color: "text-green-650 bg-green-50 dark:bg-green-950/20"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 pb-16">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <h2 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white tracking-tight">
          PowerWatch Electricity Department
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
          Serving over 4.5 million households across the state. We manage electrical transmission, distribution, and grid health monitoring.
        </p>
      </div>

      {/* Grid Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="space-y-4.5 text-left">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">
            Our Mission & Commitment
          </h3>
          <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
            The PowerWatch Grid Control division is dedicated to maintaining high-voltage transmission lines and distribution networks. Our crews operate in extreme environments to ensure your power supply remains uninterrupted.
          </p>
          <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
            Through real-time telemetry updates and transparency, we aim to eliminate the uncertainty associated with power cuts. By providing citizens with granular location updates and clear expected restoration timelines, we enable better daily scheduling and commerce.
          </p>
        </div>
        <div className="bg-gradient-to-br from-primary-900 to-indigo-950 p-8 rounded-2xl text-white space-y-6 relative overflow-hidden shadow-lg">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:16px_16px]" />
          <h4 className="text-base font-bold relative z-10">Our Operational Scope</h4>
          <div className="grid grid-cols-2 gap-4 relative z-10">
            <div className="p-4 bg-white/5 rounded-xl border border-white/10">
              <span className="block text-2xl font-black text-secondary-400">12</span>
              <span className="text-[10px] text-gray-300 font-bold uppercase">Grid Stations</span>
            </div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/10">
              <span className="block text-2xl font-black text-secondary-400">320+</span>
              <span className="text-[10px] text-gray-300 font-bold uppercase">Field Technicians</span>
            </div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/10">
              <span className="block text-2xl font-black text-secondary-400">99.2%</span>
              <span className="text-[10px] text-gray-300 font-bold uppercase">Supply Reliability</span>
            </div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/10">
              <span className="block text-2xl font-black text-secondary-400">18 Mins</span>
              <span className="text-[10px] text-gray-300 font-bold uppercase">Avg. Response Time</span>
            </div>
          </div>
        </div>
      </div>

      {/* Core Values */}
      <div className="space-y-6">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white text-center">
          Our Core Operations Principles
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <div
              key={i}
              className="bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-850 rounded-2xl p-5 shadow-sm space-y-4 hover:shadow-md transition-all text-left"
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${v.color}`}>
                <v.icon className="w-5.5 h-5.5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-gray-900 dark:text-white">{v.title}</h4>
                <p className="text-xs text-gray-505 dark:text-gray-400 leading-relaxed">
                  {v.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
