"use client";

import { useState } from "react";
import Papa from "papaparse";

import UploadBox from "../components/UploadBox";
import CsvPreview from "../components/CsvPreview";
import ResultTable from "../components/ResultTable";
import StatsCards from "../components/StatsCards";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [csvData, setCsvData] = useState<any[]>([]);
  const [crmData, setCrmData] = useState<any[]>([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const selectedFile = e.target.files?.[0];

    if (!selectedFile) return;

    setFile(selectedFile);
    setMessage("");
    setCrmData([]);

    Papa.parse(selectedFile, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        setCsvData(results.data as any[]);
      },
    });
  };

  const confirmImport = async () => {
    if (!file) {
      alert("Please select a CSV file");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch(
        "https://groweasy-ai-importer-ar7k.onrender.com/api/upload",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      setMessage(data.message);

      let aiData = data.data;

      if (typeof aiData === "string") {
        aiData = aiData
          .replace(/```json/g, "")
          .replace(/```/g, "")
          .trim();

        aiData = JSON.parse(aiData);
      }

      setCrmData(aiData);
    } catch (error) {
      console.error(error);
      setMessage("Upload Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-7xl mx-auto">

        <UploadBox
          file={file}
          loading={loading}
          onFileChange={handleFileChange}
          onConfirmImport={confirmImport}
        />

        {message && (
          <div className="mt-6 bg-green-100 border border-green-300 text-green-700 p-4 rounded-lg text-center font-semibold">
            {message}
          </div>
        )}

        <CsvPreview data={csvData} />

        <ResultTable data={crmData} />

        {crmData.length > 0 && (
          <StatsCards
            importedCount={crmData.length}
            skippedCount={csvData.length - crmData.length}
          />
        )}

      </div>

    </main>
  );
}