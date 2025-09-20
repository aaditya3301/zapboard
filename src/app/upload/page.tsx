"use client";

import { useState, useRef, ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function UploadPage() {
  const router = useRouter();
  const [dragActive, setDragActive] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadComplete, setUploadComplete] = useState(false);
  const [analysisId, setAnalysisId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const filesArray = Array.from(e.dataTransfer.files);
      const zipFiles = filesArray.filter(file => file.type === 'application/zip' || file.name.endsWith('.zip'));
      
      if (zipFiles.length > 0) {
        setSelectedFiles(zipFiles);
      } else {
        alert("Please upload a ZIP file containing Gerber files.");
      }
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const filesArray = Array.from(e.target.files);
      const zipFiles = filesArray.filter(file => file.type === 'application/zip' || file.name.endsWith('.zip'));
      
      if (zipFiles.length > 0) {
        setSelectedFiles(zipFiles);
      } else {
        alert("Please upload a ZIP file containing Gerber files.");
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (selectedFiles.length === 0) {
      alert("Please select a ZIP file first.");
      return;
    }

    setUploading(true);
    
    // Simulate file upload with progress
    let progress = 0;
    const interval = setInterval(() => {
      progress += 5;
      if (progress >= 100) {
        clearInterval(interval);
        setUploadComplete(true);
        setAnalysisId("mock-analysis-id-12345");
        setTimeout(() => {
          router.push("/analysis/mock-analysis-id-12345");
        }, 1500);
      }
      setUploadProgress(progress);
    }, 200);
  };

  const resetForm = () => {
    setSelectedFiles([]);
    setUploading(false);
    setUploadProgress(0);
    setUploadComplete(false);
    setAnalysisId(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-28 pb-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Upload Your Gerber Files
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-lg mx-auto">
            Upload your Gerber files as a ZIP archive to get AI analysis and a quick quote
          </p>
        </div>

        {!uploadComplete ? (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden mb-8">
            <div className="p-8">
              <div
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                className={`flex flex-col items-center justify-center h-64 rounded-lg border-2 border-dashed transition-colors ${
                  dragActive ? "border-blue-600 bg-blue-50 dark:bg-blue-900/20" : "border-gray-300 dark:border-gray-600"
                }`}
              >
                {selectedFiles.length > 0 ? (
                  <div className="text-center">
                    <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 dark:bg-green-900/20">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-8 w-8 text-green-600 dark:text-green-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <p className="text-lg font-medium text-gray-900 dark:text-white">
                      File Selected:
                    </p>
                    {selectedFiles.map((file) => (
                      <p key={file.name} className="text-sm text-gray-500 dark:text-gray-400">
                        {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)
                      </p>
                    ))}
                  </div>
                ) : (
                  <div className="text-center px-4">
                    <svg
                      className="mx-auto h-12 w-12 text-gray-400"
                      stroke="currentColor"
                      fill="none"
                      viewBox="0 0 48 48"
                      aria-hidden="true"
                    >
                      <path
                        d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                      Drag and drop your ZIP file here, or
                    </p>
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="mt-2 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-blue-700 dark:text-blue-300 bg-blue-100 dark:bg-blue-900/30 hover:bg-blue-200 dark:hover:bg-blue-900/50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    >
                      Browse files
                    </button>
                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                      (ZIP file containing Gerber files, max 50MB)
                    </p>
                  </div>
                )}
              </div>
              <input
                ref={fileInputRef}
                onChange={handleFileChange}
                type="file"
                accept=".zip"
                className="hidden"
              />
            </div>

            {selectedFiles.length > 0 && !uploading && (
              <div className="flex justify-center p-4 bg-gray-50 dark:bg-gray-700">
                <button
                  onClick={handleSubmit}
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md shadow-sm transition-colors"
                >
                  Upload and Analyze
                </button>
                <button
                  onClick={resetForm}
                  className="ml-4 px-6 py-3 bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 text-gray-800 dark:text-white font-medium rounded-md shadow-sm transition-colors"
                >
                  Cancel
                </button>
              </div>
            )}

            {uploading && (
              <div className="p-4 bg-gray-50 dark:bg-gray-700">
                <div className="mb-2 flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Uploading...
                  </span>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {uploadProgress}%
                  </span>
                </div>
                <div className="w-full h-2 bg-gray-200 dark:bg-gray-600 rounded-full">
                  <div
                    className="h-2 bg-blue-600 rounded-full transition-all duration-300 ease-out"
                    style={{ width: `${uploadProgress}%` }}
                  ></div>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 text-center">
            <div className="mb-4 flex justify-center">
              <div className="rounded-full bg-green-100 dark:bg-green-900/20 p-3">
                <svg
                  className="h-8 w-8 text-green-600 dark:text-green-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M5 13l4 4L19 7"
                  ></path>
                </svg>
              </div>
            </div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Upload Complete!
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Your file has been uploaded successfully. Redirecting you to the analysis page...
            </p>
            <div className="flex justify-center">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 dark:border-blue-400"></div>
            </div>
          </div>
        )}

        <div className="mt-12">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            How It Works
          </h2>
          <ol className="space-y-4">
            <li className="flex items-center">
              <div className="bg-blue-100 dark:bg-blue-900/20 rounded-full w-8 h-8 flex items-center justify-center mr-3">
                <span className="text-blue-600 dark:text-blue-400 font-semibold">1</span>
              </div>
              <span className="text-gray-700 dark:text-gray-300">
                Upload your Gerber files in ZIP format
              </span>
            </li>
            <li className="flex items-center">
              <div className="bg-blue-100 dark:bg-blue-900/20 rounded-full w-8 h-8 flex items-center justify-center mr-3">
                <span className="text-blue-600 dark:text-blue-400 font-semibold">2</span>
              </div>
              <span className="text-gray-700 dark:text-gray-300">
                Our AI analyzes your files for errors and manufacturing issues
              </span>
            </li>
            <li className="flex items-center">
              <div className="bg-blue-100 dark:bg-blue-900/20 rounded-full w-8 h-8 flex items-center justify-center mr-3">
                <span className="text-blue-600 dark:text-blue-400 font-semibold">3</span>
              </div>
              <span className="text-gray-700 dark:text-gray-300">
                Get an instant quote based on board specifications
              </span>
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
}