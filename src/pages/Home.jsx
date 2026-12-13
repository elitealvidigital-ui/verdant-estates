import Hero from '../sections/home/Hero';
import Intro from '../sections/home/Intro';
import Triptych from '../sections/home/Triptych';
import HolidayHomes from '../sections/home/HolidayHomes';
import Statement from '../sections/home/Statement';
import Connectivity from '../sections/home/Connectivity';
import Residences from '../sections/home/Residences';
import ValueStory from '../sections/home/ValueStory';
import Customizer from '../sections/home/Customizer';
import Insights from '../sections/home/Insights';
import GetInTouch from '../sections/home/GetInTouch';
import useDocumentTitle from '../lib/useDocumentTitle';

export default function Home() {
  useDocumentTitle('');
  return (
    <>
      <Hero />
      <div id="header-sentinel" aria-hidden="true" />
      <Intro />
      <Triptych />
      <HolidayHomes />
      <Statement />
      <Connectivity />
      <Residences />
      <ValueStory />
      <Customizer />
      <Insights />
      <GetInTouch />
    </>
  );
}
