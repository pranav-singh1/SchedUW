"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface ExtractedEvent {
  event_name: string;
  category: 'exam' | 'assignment' | 'project' | 'quiz';
  date: string;
  time?: string;
  is_all_day: boolean;
  raw_text: string;
  context: string;
  confidence: number;
}

const processingSteps = [
  { text: "Extracting course information...", duration: 1500 },
  { text: "Identifying assignments and deadlines...", duration: 2000 },
  { text: "Detecting exam schedules...", duration: 1500 },
  { text: "Analyzing grading weights...", duration: 1000 },
  { text: "Checking for conflicts...", duration: 1500 },
  { text: "Building your calendar...", duration: 2000 },
  { text: "Almost done...", duration: 1000 },
];

export default function ProcessingPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const processUpload = async () => {
      try {
        // Get upload data from localStorage
        const uploadDataStr = localStorage.getItem('syllabusUpload');
        if (!uploadDataStr) {
          setError('No syllabus data found. Please upload again.');
          return;
        }

        const uploadData = JSON.parse(uploadDataStr);
        
        // Simulate processing steps for UI feedback
        let stepIndex = 0;
        const stepInterval = setInterval(() => {
          if (stepIndex < processingSteps.length - 1) {
            setCurrentStep(stepIndex);
            setProgress(((stepIndex + 1) / processingSteps.length) * 90); // Go up to 90%
            stepIndex++;
          }
        }, 800);

        // Call extraction API
        let extractResponse;
        
        if (uploadData.pastedText && uploadData.pastedText.trim()) {
          // Send pasted text
          extractResponse = await fetch('/api/extract', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              text: uploadData.pastedText,
            }),
          });
        } else if (uploadData.files && uploadData.files.length > 0) {
          // Send PDF file
          const fileData = localStorage.getItem('syllabusFile');
          if (fileData) {
            // Convert base64 back to file
            const response = await fetch(fileData);
            const blob = await response.blob();
            
            const formData = new FormData();
            formData.append('file', blob, uploadData.files[0].name);
            
            extractResponse = await fetch('/api/extract', {
              method: 'POST',
              body: formData,
            });
          }
        }

        if (!extractResponse || !extractResponse.ok) {
          throw new Error('Failed to extract syllabus data');
        }

        const extractData = await extractResponse.json();
        
        if (!extractData.success || !extractData.events) {
          throw new Error(extractData.error || 'Failed to extract events');
        }

        clearInterval(stepInterval);
        setProgress(100);
        setCurrentStep(processingSteps.length - 1);

        // Store extracted events for dashboard
        localStorage.setItem('extractedEvents', JSON.stringify(extractData));
        
        // Clean up upload data
        localStorage.removeItem('syllabusUpload');
        localStorage.removeItem('syllabusFile');

        // Navigate to dashboard after a brief delay
        setTimeout(() => {
          router.push('/dashboard');
        }, 1000);

      } catch (err: any) {
        console.error('Processing error:', err);
        setError(err.message || 'An error occurred while processing your syllabus');
      }
    };

    processUpload();
  }, [router]);

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-red-100 flex items-center justify-center p-6">
        <div className="max-w-2xl w-full bg-white rounded-3xl shadow-2xl p-12 text-center">
          <div className="text-6xl mb-6">❌</div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Processing Failed</h2>
          <p className="text-gray-600 mb-8">{error}</p>
          <button
            onClick={() => router.push('/upload')}
            className="bg-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-secondary transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-secondary to-primary flex items-center justify-center p-6">
      <div className="max-w-2xl w-full bg-white rounded-3xl shadow-2xl p-12 text-center">
        {/* Animated Icon */}
        <div className="mb-8">
          <div className="relative w-32 h-32 mx-auto">
            <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping"></div>
            <div className="relative w-32 h-32 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-6xl animate-pulse">
              🤖
            </div>
          </div>
        </div>

        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Processing Your Syllabi
        </h2>
        <p className="text-gray-600 mb-8">
          Our AI is analyzing your course materials and building your semester structure.
        </p>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="text-sm text-gray-500 mt-2">{Math.round(progress)}% complete</p>
        </div>

        {/* Current Step */}
        <div className="space-y-3">
          {processingSteps.map((step, index) => (
            <div
              key={index}
              className={`flex items-center gap-3 p-3 rounded-lg transition-all ${
                index === currentStep
                  ? "bg-primary/10 text-primary font-semibold"
                  : index < currentStep
                  ? "text-green-600"
                  : "text-gray-400"
              }`}
            >
              <span className="text-2xl">
                {index < currentStep ? "✅" : index === currentStep ? "⏳" : "⭕"}
              </span>
              <span>{step.text}</span>
            </div>
          ))}
        </div>

        {/* Fun Fact */}
        <div className="mt-8 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
          <p className="text-sm text-gray-700">
            <span className="font-semibold">💡 Did you know?</span> Students spend an average of
            3-4 hours manually organizing syllabi each semester. You're getting that time back.
          </p>
        </div>
      </div>
    </div>
  );
}
