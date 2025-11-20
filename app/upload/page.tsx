"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function UploadPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [pastedText, setPastedText] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const router = useRouter();

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    setFiles((prev) => [...prev, ...droppedFiles]);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      setFiles((prev) => [...prev, ...selectedFiles]);
    }
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleUpload = () => {
    if (files.length === 0 && pastedText.trim().length === 0) return;
    
    // Store upload data in localStorage for processing page
    const uploadData = {
      files: files.map(f => ({ name: f.name, size: f.size, type: f.type })),
      pastedText: pastedText,
      timestamp: Date.now()
    };
    localStorage.setItem('syllabusUpload', JSON.stringify(uploadData));
    
    // Store actual files for API call
    if (files.length > 0) {
      // Convert first file to base64 for storage (simplified - in production use FormData directly)
      const reader = new FileReader();
      reader.onload = () => {
        localStorage.setItem('syllabusFile', reader.result as string);
        router.push("/processing");
      };
      reader.readAsDataURL(files[0]);
    } else {
      router.push("/processing");
    }
  };

  const hasContent = files.length > 0 || pastedText.trim().length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-primary">Academic Command Center</h1>
          <button
            onClick={() => router.push("/")}
            className="text-gray-600 hover:text-gray-900"
          >
            ← Back
          </button>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Upload Your Syllabi
          </h2>
          <p className="text-lg text-gray-600">
            Drop your course syllabi files or paste text directly below.
          </p>
        </div>

        {/* Upload Zone */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`border-4 border-dashed rounded-2xl p-12 text-center transition-all mb-8 ${
            isDragging
              ? "border-primary bg-primary/5 scale-105"
              : "border-gray-300 bg-white hover:border-primary/50"
          }`}
        >
          <input
            type="file"
            id="file-upload"
            multiple
            accept=".pdf,.doc,.docx,.txt,image/*"
            onChange={handleFileSelect}
            className="hidden"
          />
          <label htmlFor="file-upload" className="cursor-pointer">
            <div className="text-6xl mb-4">📄</div>
            <p className="text-xl font-semibold text-gray-700 mb-2">
              Drag and drop your syllabi here
            </p>
            <p className="text-gray-500 mb-4">or</p>
            <span className="inline-block bg-primary text-white px-6 py-3 rounded-full font-semibold hover:bg-secondary transition-colors">
              Browse Files
            </span>
            <p className="text-sm text-gray-400 mt-4">
              Supports PDF, Word docs, images, and text files
            </p>
          </label>
        </div>

        {/* Paste Text Zone */}
        <div className="bg-white rounded-2xl shadow-sm p-8 mb-8 border border-gray-200">
          <div className="flex items-center gap-2 mb-4">
             <span className="text-2xl">📋</span>
             <h3 className="text-xl font-bold text-gray-900">
               Or Paste Syllabus Content
             </h3>
          </div>
          <textarea
            value={pastedText}
            onChange={(e) => setPastedText(e.target.value)}
            placeholder="Paste text from your syllabus here if you don't have a file..."
            className="w-full h-48 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all font-mono text-sm"
          />
        </div>

        {/* File List & Actions */}
        {hasContent && (
          <div className="mt-8 bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              Ready to Process
            </h3>
            
            {files.length > 0 && (
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Files ({files.length})</h4>
                <div className="space-y-3">
                  {files.map((file, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">
                          {file.type.includes("pdf")
                            ? "📕"
                            : file.type.includes("image")
                            ? "🖼️"
                            : "📄"}
                        </span>
                        <div>
                          <p className="font-medium text-gray-900">{file.name}</p>
                          <p className="text-sm text-gray-500">
                            {(file.size / 1024).toFixed(1)} KB
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => removeFile(index)}
                        className="text-red-500 hover:text-red-700 font-semibold"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {pastedText.trim().length > 0 && (
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Text Content</h4>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                   <div className="flex items-center gap-3">
                     <span className="text-2xl">📝</span>
                     <div>
                        <p className="font-medium text-gray-900">Pasted Syllabus Text</p>
                        <p className="text-sm text-gray-500">{pastedText.length} characters</p>
                     </div>
                   </div>
                   <button
                      onClick={() => setPastedText("")}
                      className="text-red-500 hover:text-red-700 font-semibold"
                   >
                      Clear
                   </button>
                </div>
              </div>
            )}

            <button
              onClick={handleUpload}
              className="w-full mt-2 bg-primary text-white py-4 rounded-full font-bold text-lg hover:bg-secondary transition-all transform hover:scale-105 shadow-lg"
            >
              Process Syllabus Content →
            </button>
          </div>
        )}

        {/* Info Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <InfoCard
            icon="🔒"
            title="Secure"
            description="Your files are processed securely and never shared."
          />
          <InfoCard
            icon="⚡"
            title="Fast"
            description="AI processing typically takes under 60 seconds."
          />
          <InfoCard
            icon="✨"
            title="Accurate"
            description="~95% accuracy with manual review before confirmation."
          />
        </div>
      </div>
    </div>
  );
}

function InfoCard({ icon, title, description }: { icon: string; title: string; description: string }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md text-center">
      <div className="text-4xl mb-3">{icon}</div>
      <h4 className="font-bold text-gray-900 mb-2">{title}</h4>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
}
