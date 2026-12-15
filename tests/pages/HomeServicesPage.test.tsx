import { describe, expect, it, vi } from 'vitest';
import { fireEvent, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { HomeServicesPage } from '@/pages/HomeServicesPage';
import { setPreferredLanguage } from '@/i18n';
import {
  ALL_SERVICES,
  POPULAR_SERVICES,
  SERVICE_CATEGORIES,
} from '@/features/homeServices/content';
import { renderApp } from '../helpers/render';

function renderPage() {
  return renderApp(<HomeServicesPage />, '/home-services');
}

describe('HomeServicesPage', () => {
  it('renders every section from the design', () => {
    renderPage();
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Home services at your doorstep',
      }),
    ).toBeInTheDocument();
    for (const title of [
      'What are you looking for?',
      'Popular Services',
      'All Services',
      'Want to Join Us?',
    ]) {
      expect(
        screen.getByRole('heading', { level: 2, name: title }),
      ).toBeInTheDocument();
    }
    expect(screen.getByText('5M+')).toBeInTheDocument();
    expect(screen.getByText('Customers Globally')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Join Now' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'HomeCare home' })).toHaveAttribute(
      'href',
      '/home-services',
    );
    expect(screen.getByRole('link', { name: 'Sign In' })).toHaveAttribute(
      'href',
      '/login',
    );
  });

  it('renders all categories and service cards with formatted prices', () => {
    renderPage();
    const categories = screen
      .getByRole('heading', { name: 'What are you looking for?' })
      .closest('section');
    expect(
      within(categories as HTMLElement).getAllByRole('listitem'),
    ).toHaveLength(SERVICE_CATEGORIES.length);
    expect(
      screen.getByRole('link', { name: 'Electrician, Plumber & Carpenter' }),
    ).toBeInTheDocument();

    const popular = screen
      .getByRole('heading', { name: 'Popular Services' })
      .closest('section') as HTMLElement;
    expect(within(popular).getAllByRole('article')).toHaveLength(
      POPULAR_SERVICES.length,
    );
    expect(within(popular).getByText('$10.99')).toBeInTheDocument();
    expect(within(popular).getByText('$59.90')).toBeInTheDocument();

    const all = screen
      .getByRole('heading', { name: 'All Services' })
      .closest('section') as HTMLElement;
    expect(within(all).getAllByRole('article')).toHaveLength(
      ALL_SERVICES.length,
    );
    expect(
      within(all).getByRole('button', {
        name: 'Add Fan repair (ceiling/ exhaust/ wall)',
      }),
    ).toBeInTheDocument();
    expect(
      within(all).getByRole('link', { name: 'See more All Services' }),
    ).toBeInTheDocument();
  });

  it('exposes a labelled search form that stays on the page', async () => {
    const user = userEvent.setup();
    renderPage();
    const search = screen.getByRole('searchbox', { name: 'Search services' });
    expect(search).toHaveAttribute(
      'placeholder',
      'Search for “Ac Cleaning Service”',
    );
    await user.type(search, 'cleaning');
    const submitted = fireEvent.submit(
      screen.getByRole('search').closest('form') as HTMLFormElement,
    );
    expect(submitted).toBe(false);
    expect(search).toHaveValue('cleaning');
  });

  it('scrolls a rail forward and wraps back to the start', async () => {
    const user = userEvent.setup();
    renderPage();
    const next = screen.getByRole('button', {
      name: 'Show more Popular Services',
    });
    const track = next.parentElement?.querySelector('ul') as HTMLUListElement;
    const scrollTo = vi.fn();
    track.scrollTo = scrollTo;
    Object.defineProperty(track, 'clientWidth', { value: 600 });
    Object.defineProperty(track, 'scrollWidth', { value: 1200 });

    await user.click(next);
    expect(scrollTo).toHaveBeenLastCalledWith({
      left: 600,
      behavior: 'smooth',
    });

    track.scrollLeft = 600;
    await user.click(next);
    expect(scrollTo).toHaveBeenLastCalledWith({ left: 0, behavior: 'smooth' });
    expect(
      screen.getByRole('button', { name: 'Show more categories' }),
    ).toBeInTheDocument();
  });

  it('labels footer navigation, store badges and social links', () => {
    renderPage();
    const footer = screen.getByRole('contentinfo', { name: 'HomeCare footer' });
    expect(
      within(footer).getByRole('navigation', { name: 'Company' }),
    ).toBeInTheDocument();
    expect(
      within(footer).getByRole('link', { name: 'Become a Service Partner' }),
    ).toBeInTheDocument();
    expect(
      within(footer).getByRole('img', { name: 'Download on the App Store' }),
    ).toBeInTheDocument();
    expect(
      within(footer).getByRole('link', { name: 'LinkedIn' }),
    ).toBeInTheDocument();
    expect(
      within(footer).getByText(
        `© Copyright ${new Date().getFullYear()} HomeCare`,
      ),
    ).toBeInTheDocument();
  });

  it('renders Japanese translations', async () => {
    await setPreferredLanguage('ja');
    renderPage();
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'ご自宅に届くホームサービス',
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: '人気のサービス' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'サインイン' }),
    ).toBeInTheDocument();
  });
});
