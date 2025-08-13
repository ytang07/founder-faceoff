import Hero from '@/components/Hero';
import Startups from '@/components/Startups';
import Bracket from '@/components/Bracket';
import Calendar from '@/components/Calendar';
import Judges from '@/components/Judges';
import Sponsors from '@/components/Sponsors';

export default function Home() {
  return (
    <div className="font-sans antialiased">
      <Hero />
      <Startups />
      <Bracket />
      <Calendar />
      <Judges />
      <Sponsors />
    </div>
  );
}
