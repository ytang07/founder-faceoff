import React from 'react';

const Bracket: React.FC = () => {
  return (
    <section className="py-16 px-8 bg-[var(--background)] dark:bg-[var(--background)] text-center">
      <h2 className="text-4xl font-bold text-[var(--foreground)] dark:text-[var(--foreground)] mb-12">
        Tournament Bracket
      </h2>
      <div className="flex justify-center items-center h-96 border-2 border-purple-300 dark:border-purple-600 rounded-lg bg-purple-50 dark:bg-purple-700">
        <p className="text-xl text-purple-600 dark:text-purple-300">Bracket visualization coming soon!</p>
      </div>
    </section>
  );
};

export default Bracket;
