import Carousel from '../components/Carousel';
import StatsSection from '../components/StatsSection';
import EventsSection from '../components/EventsSection';
import FeaturedProject from '../components/FeaturedProject';
import SponsorsSection from '../components/SponsorsSection';

type Page = 'home' | 'projects' | 'competitions' | 'about' | 'support';

type Props = {
  onNavigate: (page: Page) => void;
};

export default function HomePage({ onNavigate }: Props) {
  return (
    <div>
      <Carousel />
      <StatsSection />
      <EventsSection onNavigate={() => onNavigate('projects')} />
      <FeaturedProject onNavigate={() => onNavigate('projects')} />
      <SponsorsSection />
    </div>
  );
}
