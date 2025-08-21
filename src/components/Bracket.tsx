import React from 'react';

const Bracket: React.FC = () => {
  return (
    <section className="py-16 px-8 bg-[var(--background)] dark:bg-[var(--background)] text-center">
      <h2 className="text-4xl font-bold text-[var(--foreground)] dark:text-[var(--foreground)] mb-12">
        Tournament Bracket
      </h2>
      <div className="flex justify-center items-center h-96 border-2 border-[var(--purple-border)] dark:border-[var(--purple-border)] rounded-lg bg-[var(--purple-light)] dark:bg-[var(--primary-purple)]">
        <p className="text-xl text-[var(--purple-text)] dark:text-[var(--purple-text)]">Bracket visualization coming soon!</p>
      </div>
    </section>
  );
};

export default Bracket;
