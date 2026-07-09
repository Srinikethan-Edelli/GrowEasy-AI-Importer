"use client";

import React from "react";

interface ResultTableProps {
  data: any[];
}

export default function ResultTable({ data }: ResultTableProps) {
  if (!data || data.length === 0) return null;

  return (
    <div className="mt-10 bg-white rounded-xl shadow-lg p-6">

      <h2 className="text-2xl font-bold mb-5">
        AI Parsed CRM Records
      </h2>

      <div className="overflow-x-auto max-h-96 overflow-y-auto">

        <table className="min-w-full border border-gray-300">

          <thead className="bg-green-100 sticky top-0">

            <tr>
              <th className="border px-4 py-3">Name</th>
              <th className="border px-4 py-3">Email</th>
              <th className="border px-4 py-3">Mobile</th>
              <th className="border px-4 py-3">Company</th>
              <th className="border px-4 py-3">City</th>
              <th className="border px-4 py-3">Status</th>
            </tr>

          </thead>

          <tbody>

            {data.map((row: any, index: number) => (

              <tr
                key={index}
                className="hover:bg-green-50"
              >
                <td className="border px-4 py-2">
                  {row.name || "-"}
                </td>

                <td className="border px-4 py-2">
                  {row.email || "-"}
                </td>

                <td className="border px-4 py-2">
                  {row.mobile_without_country_code || "-"}
                </td>

                <td className="border px-4 py-2">
                  {row.company || "-"}
                </td>

                <td className="border px-4 py-2">
                  {row.city || "-"}
                </td>

                <td className="border px-4 py-2">
                  <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 font-semibold">
                    {row.crm_status || "-"}
                  </span>
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}