import { brand } from '../data/siteConfig';
import { useUI } from '../context/UIContext';
import Icon from './Icons';

export default function StickyRail({ visible }) {
  const { open } = useUI();
  const insta = brand.socials.find((s) => s.key === 'instagram');
  const cell = 'grid h-[46px] w-full place-items-center text-white transition-colors duration-200 hover:bg-[#02603e] hover:text-gold';
  return (
    <>
    <aside
      aria-label="Quick contact"
      className={`fixed right-0 top-1/2 z-[50] hidden w-[42px] -translate-y-1/2 flex-col overflow-hidden rounded-l-[4px] bg-emerald shadow-rail transition-all duration-300 ease-out sm:flex ${
        visible ? 'translate-x-0 opacity-100' : 'pointer-events-none translate-x-full opacity-0'
      }`}
    >
      <a href={brand.whatsappHref} target="_blank" rel="noreferrer" className={cell} aria-label="WhatsApp" tabIndex={visible ? 0 : -1}>
        <Icon name="whatsapp" size={18} />
      </a>
      <span className="mx-auto h-px w-6 bg-white/15" />
      <a href={brand.phoneHref} className={cell} aria-label="Call us" tabIndex={visible ? 0 : -1}>
        <Icon name="phone" size={17} />
      </a>
      <span className="mx-auto h-px w-6 bg-white/15" />
      <button type="button" onClick={() => open('callback')} tabIndex={visible ? 0 : -1} className="flex h-[188px] w-full items-center justify-center text-white transition-colors duration-200 hover:bg-[#02603e] hover:text-gold">
        <span className="vertical-text whitespace-nowrap font-sans text-[10px] font-semibold uppercase tracking-[0.16em]">Request a Callback</span>
      </button>
      <span className="mx-auto h-px w-6 bg-white/15" />
      <a href={insta.href} target="_blank" rel="noreferrer" className={cell} aria-label="Instagram" tabIndex={visible ? 0 : -1}>
        <Icon name="instagram" size={18} />
      </a>
    </aside>
    {/* Phone: compact bottom bar (same 4 actions) */}
    <div
      className={`fixed inset-x-0 bottom-0 z-[50] grid grid-cols-[1fr_1fr_2fr] border-t border-white/10 bg-emerald text-white transition-transform duration-300 sm:hidden ${visible ? 'translate-y-0' : 'translate-y-full'}`}
    >
      <a href={brand.whatsappHref} target="_blank" rel="noreferrer" className="grid h-12 place-items-center border-r border-white/10" aria-label="WhatsApp">
        <Icon name="whatsapp" size={18} />
      </a>
      <a href={brand.phoneHref} className="grid h-12 place-items-center border-r border-white/10" aria-label="Call us">
        <Icon name="phone" size={17} />
      </a>
      <button type="button" onClick={() => open('callback')} className="h-12 font-sans text-[10px] font-semibold uppercase tracking-[0.14em]">
        Request a Callback
      </button>
    </div>
    </>
  );
}
