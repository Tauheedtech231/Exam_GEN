'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function ExamGeneratorClient() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Any initialization logic can go here
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Exam Generator</h1>
      
      <div className="bg-white rounded-lg shadow-md p-6">
        <p className="mb-4">Welcome to the Exam Generator. Create customized exams with various question types.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <div className="bg-blue-50 p-4 rounded-md">
            <h2 className="text-lg font-semibold mb-2">Create New Exam</h2>
            <p className="text-sm text-gray-600 mb-4">Start from scratch with custom questions</p>
            <button 
              onClick={() => router.push('/generate-paper')} 
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
            >
              Get Started
            </button>
          </div>
          
          <div className="bg-green-50 p-4 rounded-md">
            <h2 className="text-lg font-semibold mb-2">Use Template</h2>
            <p className="text-sm text-gray-600 mb-4">Start with a pre-defined exam template</p>
            <button 
              onClick={() => router.push('/saved-papers')} 
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors"
            >
              Browse Templates
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}