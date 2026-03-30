import UnstyledLink from '@/components/links/UnstyledLink';

const navLinks = [
  { href: '#product', label: 'Product' },
  { href: '#use-cases', label: 'Use cases' },
  { href: '#resources', label: 'Resources' },
] as const;

export default function LandingHeader() {
  return (
    <header className='sticky top-0 z-50 border-b border-white/45 bg-white/28 shadow-[0_12px_40px_rgba(108,124,179,0.14)] backdrop-blur-2xl supports-[backdrop-filter]:bg-white/18'>
      <div className='layout flex h-16 items-center justify-between gap-6'>
        <div className='flex items-center gap-10'>
          <UnstyledLink
            href='/'
            className='text-[1.7rem] font-black tracking-[-0.06em] text-slate-950'
          >
            SwipeX
          </UnstyledLink>

          <nav
            aria-label='Primary'
            className='hidden items-center gap-8 md:flex'
          >
            {navLinks.map((item) => (
              <UnstyledLink
                key={item.label}
                href={item.href}
                className='text-sm font-medium text-slate-500 transition-colors duration-200 hover:text-slate-950'
              >
                {item.label}
              </UnstyledLink>
            ))}
          </nav>
        </div>

        <div className='flex items-center gap-3'>
          <UnstyledLink
            href='#login'
            className='rounded-full px-3 py-2 text-sm font-semibold text-slate-500 transition-colors duration-200 hover:text-slate-950'
          >
            Login
          </UnstyledLink>
          <UnstyledLink
            href='#try-now'
            className='inline-flex items-center justify-center rounded-full bg-[linear-gradient(135deg,#5b63d9,#4d72de)] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(91,99,217,0.28)] transition-transform duration-200 hover:-translate-y-0.5'
          >
            Try Now
          </UnstyledLink>
        </div>
      </div>
    </header>
  );
}
