import { describe, expect, it, vi } from 'vitest';
import { fireEvent, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from '@/components/common/Button';
import { renderApp } from '../../helpers/render';

describe('Button component', () => {
  it('renders children and handles click events', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    renderApp(<Button onClick={handleClick}>Click Me</Button>);

    const button = screen.getByRole('button', { name: 'Click Me' });
    expect(button).toBeInTheDocument();

    await user.click(button);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('is disabled and prevents click when disabled prop is true', () => {
    const handleClick = vi.fn();

    renderApp(
      <Button disabled onClick={handleClick}>
        Disabled Button
      </Button>,
    );

    const button = screen.getByRole('button', { name: 'Disabled Button' });
    expect(button).toBeDisabled();

    fireEvent.click(button);
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('renders loading spinner and is disabled when isLoading is true', () => {
    renderApp(<Button isLoading>Submit</Button>);

    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
    expect(screen.queryByText('Submit')).not.toBeInTheDocument();
  });

  it('renders start and end icons based on iconPosition', () => {
    const { unmount } = renderApp(
      <Button
        icon={<span data-testid="test-icon">Icon</span>}
        iconPosition="left"
      >
        With Left Icon
      </Button>,
    );

    expect(screen.getByTestId('test-icon')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /With Left Icon/i }),
    ).toBeInTheDocument();

    unmount();

    renderApp(
      <Button
        icon={<span data-testid="test-icon-right">Icon</span>}
        iconPosition="right"
      >
        With Right Icon
      </Button>,
    );

    expect(screen.getByTestId('test-icon-right')).toBeInTheDocument();
  });

  it('renders different sizes sm and lg', () => {
    const { unmount } = renderApp(<Button size="sm">Small</Button>);
    expect(screen.getByRole('button', { name: 'Small' })).toBeInTheDocument();

    unmount();
    renderApp(<Button size="lg">Large</Button>);
    expect(screen.getByRole('button', { name: 'Large' })).toBeInTheDocument();
  });
});
