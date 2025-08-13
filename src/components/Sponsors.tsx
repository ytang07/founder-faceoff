'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
// Removed: import { getSponsors } from '../lib/notion';

// Define the type for a sponsor
interface Sponsor {
  name: string;
  sponsorshipLevel?: string; // Optional as it might not always be present
  logoUrl: string;
}

const Sponsors: React.FC = () => {
  const [sponsors, setSponsors] = useState<Sponsor[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchSponsors = async () => {
      setLoading(true);
      try {
        const response = await fetch('/api/sponsors');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data: Sponsor[] = await response.json();
        setSponsors(data);
      } catch (error) {
        console.error('Error fetching sponsors:', error);
        // Handle error state if needed, e.g., set an error message
      } finally {
        setLoading(false);
      }
    };

    fetchSponsors();
  }, []);

  return (
    <section className="py-16 px-8 bg-[var(--background)] dark:bg-[var(--background)] text-center">
      <h2 className="text-4xl font-bold text-[var(--foreground)] dark:text-[var(--foreground)] mb-12">
        Our Sponsors
      </h2>
      <div className="flex flex-wrap justify-center items-center gap-8">
        {loading ? (
          <p>Loading Sponsors...</p>
        ) : sponsors.length > 0 ? (
          sponsors.map((sponsor, index) => (
            <div key={index} className="flex flex-col items-center">
              <div className="w-32 h-16 relative"> {/* Added relative positioning for Image */}
                <Image
                  src={sponsor.logoUrl}
                  alt={sponsor.name}
                  layout="fill" // Use layout="fill" to make the image responsive within its container
                  objectFit="contain" // Ensure the image scales correctly
                  className="rounded"
                />
              </div>
              <p className="mt-2 text-sm text-[var(--foreground)]">{sponsor.name}</p>
              {sponsor.sponsorshipLevel && (
                <p className="text-xs text-gray-500">{sponsor.sponsorshipLevel}</p>
              )}
            </div>
          ))
        ) : (
          <p>No sponsors found.</p>
        )}
      </div>
    </section>
  );
};

export default Sponsors;
