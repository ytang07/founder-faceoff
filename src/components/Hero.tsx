import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="flex flex-col items-center justify-center h-screen bg-[var(--background)] dark:bg-[var(--background)] text-center p-8">
      <h1 className="text-5xl md:text-7xl font-bold text-[var(--foreground)] dark:text-[var(--foreground)] mb-4">
        Founder Faceoff
      </h1>
      <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300">
        The ultimate startup pitch contest.
      </p>
    </section>
  );
};

export default Hero;
