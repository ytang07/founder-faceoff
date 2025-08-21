'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image'; // Re-import Image
// Removed: import { getJudges } from '../lib/notion';

// Define the type for a judge
interface Judge {
  name: string;
  company: string; // Changed from title
  imageUrl: string;
  category: string; // Added category
}

// Define the type for the judges data structure
interface JudgesData {
  [key: string]: Judge[];
}

export default function Judges() {
  const [judgesData, setJudgesData] = useState<JudgesData>({});
  const [activeTab, setActiveTab] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchJudges = async () => {
      setLoading(true);
      try {
        const response = await fetch('/api/judges');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data: JudgesData = await response.json();
        setJudgesData(data);
        // Set the first tab as active by default if data is available
        if (data && Object.keys(data).length > 0) {
          setActiveTab(Object.keys(data)[0]);
        }
      } catch (error) {
        console.error('Error fetching judges:', error);
        // Handle error state if needed, e.g., set an error message
      } finally {
        setLoading(false);
      }
    };

    fetchJudges();
  }, []);

  // Handle cases where judgesData might be empty or not yet loaded
  const currentJudges = judgesData[activeTab] || [];

  return (
    <section className="py-12 bg-[var(--background)] sm:py-16 lg:py-20">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-[var(--foreground)] sm:text-4xl xl:text-5xl font-pj">
            Meet the Judges
          </h2>
        </div>

        <div className="flex justify-center mt-12">
          <div className="flex space-x-4">
            {Object.keys(judgesData).map((tabName) => (
              <button
                key={tabName}
                onClick={() => setActiveTab(tabName)}
                className={`px-4 py-2 text-sm font-medium rounded-md ${
                  activeTab === tabName
                    ? 'bg-[var(--foreground)] text-[var(--background)]'
                    : 'text-[var(--foreground)] hover:bg-[var(--purple-hover)]'
                }`}
              >
                {tabName}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="text-center mt-12">Loading Judges...</div>
        ) : currentJudges.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 mt-12 sm:grid-cols-2 lg:grid-cols-4">
            {currentJudges.map((judge, index) => (
              <div key={index} className="text-center">
                <Image // Use next/image Image component
                  className="w-32 h-32 mx-auto rounded-full" // Keep existing classes
                  src={judge.imageUrl}
                  alt={judge.name}
                  width={128} // Set width explicitly (w-32 corresponds to 128px)
                  height={128} // Set height explicitly (h-32 corresponds to 128px)
                  objectFit="cover" // Use cover for circular images
                />
                <p className="mt-4 text-lg font-bold text-[var(--foreground)]">
                  {judge.name}
                </p>
                <p className="text-sm text-gray-400">{judge.company}</p> {/* Changed from judge.title to judge.company */}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center mt-12">No judges found.</div>
        )}
      </div>
    </section>
  );
}
