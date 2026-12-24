import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import { SocialNetworkIcon } from './SocialNetworkIcon';

describe('SocialNetworkIcon', () => {
  it('names the icon by the network title', () => {
    render(<SocialNetworkIcon id="github" title="GitHub" />);
    const icon = screen.getByRole('img', { name: 'GitHub' });
    expect(icon).toHaveAttribute('data-network', 'github');
  });

  it('draws the network icon as a mask in the text colour', () => {
    const { container } = render(
      <SocialNetworkIcon id="github" title="GitHub" />,
    );
    const icon = container.querySelector(
      '[data-network="github"]',
    ) as HTMLElement;
    expect(icon.className).toContain('bg-current');
    expect(icon.style.maskImage).toContain('url(');
  });

  it('is hidden from screen readers when it has no title', () => {
    const { container } = render(<SocialNetworkIcon id="github" />);
    const icon = container.querySelector('[data-network="github"]');
    expect(icon).toHaveAttribute('aria-hidden', 'true');
    expect(screen.queryByRole('img')).toBeNull();
  });

  it('draws nothing for a network no utility is registered for', () => {
    const { container } = render(
      <SocialNetworkIcon id="myspace" title="MySpace" />,
    );
    expect(container).toBeEmptyDOMElement();
  });

  it('animates on hover when asked to', () => {
    const { container } = render(
      <SocialNetworkIcon id="github" title="GitHub" animate />,
    );
    expect(
      container.querySelector('[data-network="github"]')?.className,
    ).toContain('motion-safe:hover:-translate-y-1');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <SocialNetworkIcon id="github" title="GitHub" />,
    );
    expect((await axe(container)).violations).toEqual([]);
  });
});
