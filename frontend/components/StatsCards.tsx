"use client";

import React from "react";

interface StatsCardsProps {
  importedCount: number;
  skippedCount: number;
}

export default function StatsCards({
  importedCount,
  skippedCount,
}: StatsCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">

      <div className="bg-green-100 rounded-xl shadow-md p-6 text-center">

        <h2 className="text-4xl font-bold text-green-700">
          {importedCount}
        </h2>

        <p className="mt-2 text-lg font-semibold">
          Imported Records
        </p>

      </div>

      <div className="bg-red-100 rounded-xl shadow-md p-6 text-center">

        <h2 className="text-4xl font-bold text-red-700">
          {skippedCount}
        </h2>

        <p className="mt-2 text-lg font-semibold">
          Skipped Records
        </p>

      </div>

    </div>
  );
}