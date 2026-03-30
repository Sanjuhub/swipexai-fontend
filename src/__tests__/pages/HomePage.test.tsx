// !STARTERCONF You should delete this page

import { render, screen } from '@testing-library/react';

import HomePage from '@/app/page';

describe('Homepage', () => {
  it('renders the landing page hero', () => {
    render(<HomePage />);

    const heading = screen.getByRole('heading', {
      name: /stop designing\. start posting\./i,
    });

    expect(heading).toBeInTheDocument();
  });
});
