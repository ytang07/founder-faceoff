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
      <a href="https://forms.gle/3LxrFssYh3Nk7R1JA" className="mt-4 px-6 py-3 bg-[var(--primary-purple)] text-white font-semibold rounded-lg shadow-md hover:bg-[var(--purple-hover)] focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75">
        Apply Now
      </a>
    </section>
  );
};

export default Hero;
