import UnstyledLink from '@/components/links/UnstyledLink';

const footerLinks = [
  { href: '#product', label: 'Product' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#resources', label: 'Resources' },
  { href: '#contact', label: 'Contact' },
] as const;

export default function LandingFooter() {
  return (
    <footer className='relative border-t border-white/40 bg-white/40 backdrop-blur-xl'>
      <div className='layout flex flex-col gap-6 py-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between'>
        <div>
          <p className='text-base font-semibold text-slate-900'>SwipeX</p>
          <p className='mt-1 max-w-md'>
            AI carousel creation for founders, operators, and marketing teams.
          </p>
        </div>

        <nav aria-label='Footer' className='flex flex-wrap items-center gap-5'>
          {footerLinks.map((item) => (
            <UnstyledLink
              key={item.label}
              href={item.href}
              className='transition-colors duration-200 hover:text-slate-900'
            >
              {item.label}
            </UnstyledLink>
          ))}
        </nav>
      </div>
    </footer>
  );
}
