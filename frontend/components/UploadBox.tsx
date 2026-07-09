"use client";

import React from "react";

interface UploadBoxProps {
  file: File | null;
  loading: boolean;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onConfirmImport: () => void;
}

export default function UploadBox({
  file,
  loading,
  onFileChange,
  onConfirmImport,
}: UploadBoxProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-8">

      <h1 className="text-4xl font-bold text-center mb-8">
        GrowEasy AI CSV Importer
      </h1>

      <label className="flex flex-col items-center justify-center w-full h-60 border-2 border-dashed border-blue-400 rounded-xl cursor-pointer hover:bg-blue-50 transition">

        <div className="text-center">

          <div className="text-6xl mb-4">
            📁
          </div>

          <h2 className="text-2xl font-semibold">
            Click to Upload CSV
          </h2>

          <p className="text-gray-500 mt-2">
            or Drag & Drop Here
          </p>

          <p className="text-sm text-gray-400 mt-2">
            Supports .csv files
          </p>

          {file && (
            <div className="mt-5 bg-green-100 text-green-700 px-4 py-2 rounded-lg font-semibold">
              ✅ {file.name}
            </div>
          )}

        </div>

        <input
          type="file"
          accept=".csv"
          className="hidden"
          onChange={onFileChange}
        />

      </label>

      <button
        onClick={onConfirmImport}
        disabled={loading}
        className={`mt-8 w-full py-3 rounded-lg font-bold text-lg transition ${
          loading
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-700 text-white"
        }`}
      >
        {loading ? "Processing..." : "Confirm Import"}
      </button>

    </div>
  );
}