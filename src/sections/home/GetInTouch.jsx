import LeadForm from '../../components/LeadForm';
import Img from '../../components/Img';
import { home } from '../../data/siteConfig';

export default function GetInTouch({ withWatercolor = true, idPrefix = 'git', defaultInterest }) {
  const { eyebrow, title, subtitle, watercolor } = home.contact;
  return (
    <section id="get-in-touch" className="relative bg-cream text-ink">
      <div className="px-4 pb-8 pt-16 sm:px-6 lg:px-10 lg:pt-[100px]">
        <div className="mx-auto max-w-container text-center">
          <p data-reveal className="font-serif text-[20px] text-taupe">
            {eyebrow}
          </p>
          <h2 data-reveal className="h2 mt-3 text-emerald">
            {title[0]}
            <br />
            {title[1]}
          </h2>
          <p data-reveal className="mx-auto mt-5 max-w-[460px] text-[13.5px] text-body">
            {subtitle}
          </p>
        </div>
        <div data-reveal className="mt-12">
          <LeadForm idPrefix={idPrefix} defaultInterest={defaultInterest} />
        </div>
      </div>
      {withWatercolor ? (
        <div className="relative mt-6" aria-hidden="true">
          <Img src={watercolor} alt="" loading="lazy" className="block aspect-[3.2/1] w-full object-cover object-bottom sm:aspect-[4.45/1]" />
          <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-cream to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-[14%] bg-gradient-to-t from-footer to-transparent" />
        </div>
      ) : (
        <div className="h-16 lg:h-24" />
      )}
    </section>
  );
}
