"use client";

import React from "react";

interface CsvPreviewProps {
  data: any[];
}

export default function CsvPreview({ data }: CsvPreviewProps) {
  if (!data || data.length === 0) return null;

  return (
    <div className="mt-10 bg-white rounded-xl shadow-lg p-6">

      <h2 className="text-2xl font-bold mb-5">
        CSV Preview
      </h2>

      <div className="overflow-x-auto max-h-96 overflow-y-auto">

        <table className="min-w-full border border-gray-300">

          <thead className="bg-blue-100 sticky top-0">

            <tr>
              {Object.keys(data[0]).map((key) => (
                <th
                  key={key}
                  className="border px-4 py-3 text-left"
                >
                  {key}
                </th>
              ))}
            </tr>

          </thead>

          <tbody>

            {data.map((row, index) => (
              <tr
                key={index}
                className="hover:bg-gray-50"
              >
                {Object.values(row).map((value: any, i) => (
                  <td
                    key={i}
                    className="border px-4 py-2"
                  >
                    {String(value)}
                  </td>
                ))}
              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}