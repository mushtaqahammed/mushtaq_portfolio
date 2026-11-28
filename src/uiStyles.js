// Shared Tailwind utility patterns so the visual language stays consistent.
export const containerClass =
  'mx-auto w-[min(1120px,calc(100%-48px))] max-sm2:w-[min(1120px,calc(100%-32px))]';

export const buttonBase =
  'inline-flex cursor-pointer items-center justify-center gap-[9px] rounded-[10px] border border-transparent px-6 py-[14px] text-sm font-semibold leading-[1.2] transition-[background,color,border-color,transform] duration-200 hover:-translate-y-0.5';

export const buttonPrimary = 'bg-accent text-white hover:bg-accent-dark';
export const buttonOutlineLight =
  'border-white/30 text-white hover:border-white/50 hover:bg-white/[0.08]';
export const buttonOutline =
  'border-line bg-surface text-ink-soft hover:border-accent hover:text-accent';
export const buttonSmall = 'px-4 py-[10px] text-[13px]';

export const sectionClass =
  'scroll-mt-[88px] py-[112px] max-wide:py-24 max-nav:py-[88px]';

export const sectionHeadingClass = 'mb-[52px] max-w-[660px]';
