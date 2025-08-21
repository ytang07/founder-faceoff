'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image'; 

// Define the type for a startup
interface Startup {
  name: string;
  imageUrl: string;
  websiteUrl: string | null; 
}

const Startups: React.FC = () => {
  const [startups, setStartups] = useState<Startup[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchStartups = async () => {
      setLoading(true);
      try {
        const response = await fetch('/api/startups');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data: Startup[] = await response.json();
        
        // Log startups with missing or invalid image URLs
        data.forEach(startup => {
          if (!startup.imageUrl) {
            console.log('Startup Image URL is missing or invalid:', startup.name, startup.imageUrl);
          }
        });

        setStartups(data);
      } catch (error) {
        console.error('Error fetching startups:', error);
        // Handle error state if needed, e.g., set an error message
      } finally {
        setLoading(false);
      }
    };

    fetchStartups();
  }, []);

  return (
    <section className="py-16 px-8 bg-[var(--background)] dark:bg-[var(--background)] text-center">
      <h2 className="text-4xl font-bold text-[var(--foreground)] dark:text-[var(--foreground)] mb-12">
        The 32 Contenders
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-8">
        {loading ? (
          <p>Loading Startups...</p>
        ) : startups.length > 0 ? (
          startups.map((startup, index) => (
              // Conditionally wrap the startup block in a link if websiteUrl exists
              startup.websiteUrl ? (
                <a
                  key={index}
                  href={startup.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center p-4 border border-[var(--purple-border)] dark:border-[var(--purple-border)] rounded-lg bg-[var(--purple-light)] dark:bg-[var(--primary-purple)] h-40 no-underline hover:bg-[var(--purple-light)] dark:hover:bg-[var(--purple-hover)] transition-colors duration-300"
                >
                  {/* Using next/image Image component */}
                  <Image
                    className="w-24 h-24 mx-auto rounded-lg" // Changed to w-24 h-24 and rounded-lg
                    src={startup.imageUrl || 'https://via.placeholder.com/150'} // Ensure src is always a valid string
                    alt={startup.name}
                    width={96} // Set width explicitly (w-24 corresponds to 96px)
                    height={96} // Set height explicitly (h-24 corresponds to 96px)
                    objectFit="contain" // Use contain as it was previously specified
                  />
                  <p className="text-sm text-purple-600 dark:text-purple-300 mt-2">{startup.name}</p>
                </a>
              ) : (
                <div
                  key={index}
                  className="flex flex-col items-center justify-center p-4 border border-[var(--purple-border)] dark:border-[var(--purple-border)] rounded-lg bg-[var(--purple-light)] dark:bg-[var(--primary-purple)] h-40"
                >
                  {/* Using next/image Image component */}
                  <Image
                    className="w-24 h-24 mx-auto rounded-lg" // Changed to w-24 h-24 and rounded-lg
                    src={startup.imageUrl || 'https://via.placeholder.com/150'} // Ensure src is always a valid string
                    alt={startup.name}
                    width={96} // Set width explicitly (w-24 corresponds to 96px)
                    height={96} // Set height explicitly (h-24 corresponds to 96px)
                    objectFit="contain" // Use contain as it was previously specified
                  />
                  <p className="text-sm text-[var(--purple-text)] dark:text-[var(--purple-text)] mt-2">{startup.name}</p>
                </div>
              )
          ))
        ) : (
          <p>No startups found.</p>
        )}
      </div>
    </section>
  );
};

export default Startups;
