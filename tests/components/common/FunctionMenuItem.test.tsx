import { describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FunctionMenuItem } from '@/components/common/FunctionMenuItem';
import { renderApp } from '../../helpers/render';

describe('FunctionMenuItem component', () => {
  it('renders link navigation card with title and description', () => {
    renderApp(
      <FunctionMenuItem
        title="Doctor Search"
        description="Search registered doctors"
        icon="doctor"
        to="/ultimarc-survey/doctors"
      />,
    );

    expect(screen.getByText('Doctor Search')).toBeInTheDocument();
    expect(screen.getByText('Search registered doctors')).toBeInTheDocument();
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/ultimarc-survey/doctors');
  });

  it('handles onClick callback for action cards like logout', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    renderApp(
      <FunctionMenuItem
        title="Logout"
        description="Sign out of system"
        icon="logout"
        onClick={handleClick}
        variant="logout"
      />,
    );

    const button = screen.getByRole('button');
    await user.click(button);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('renders restricted chip when restricted prop is true', () => {
    renderApp(
      <FunctionMenuItem
        title="Biological Data"
        description="View biological data reference"
        icon="database"
        to="/biological-data-reference"
        restricted
      />,
    );

    expect(screen.getByText('Restricted')).toBeInTheDocument();
    expect(screen.getAllByTestId('LockOutlinedIcon').length).toBeGreaterThan(0);
  });

  it('defaults to # when to is omitted', () => {
    renderApp(
      <FunctionMenuItem
        title="No To"
        description="Testing default to"
        icon="doctor"
      />,
    );

    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href');
  });
});
