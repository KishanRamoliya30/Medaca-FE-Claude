import { describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { DoctorPagination } from '@/features/doctors/DoctorPagination';
import { renderApp } from '../../helpers/render';

describe('DoctorPagination', () => {
  const defaultProps = {
    currentPage: 1,
    totalPages: 10,
    pageSize: 10,
    totalCount: 95,
    onPageChange: vi.fn(),
    onPageSizeChange: vi.fn(),
  };

  it('renders summary, page buttons, and rows per page selector', () => {
    renderApp(<DoctorPagination {...defaultProps} />);

    expect(screen.getByText(/Rows per page/i)).toBeInTheDocument();
    expect(screen.getByText(/Showing 1.*10 of 95/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '1' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '5' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '10' })).toBeInTheDocument();
  });

  it('disables previous button on first page and next button on last page', () => {
    const { unmount } = renderApp(
      <DoctorPagination {...defaultProps} currentPage={1} />,
    );
    const prevButton = screen.getByRole('button', { name: /previous page/i });
    expect(prevButton).toBeDisabled();

    unmount();
    renderApp(<DoctorPagination {...defaultProps} currentPage={10} />);
    const nextButton = screen.getByRole('button', { name: /next page/i });
    expect(nextButton).toBeDisabled();
  });

  it('triggers onPageChange when clicking next, prev, and page number buttons', async () => {
    const user = userEvent.setup();
    const handlePageChange = vi.fn();

    renderApp(
      <DoctorPagination
        {...defaultProps}
        currentPage={3}
        onPageChange={handlePageChange}
      />,
    );

    const nextButton = screen.getByRole('button', { name: /next page/i });
    await user.click(nextButton);
    expect(handlePageChange).toHaveBeenCalledWith(4);

    const prevButton = screen.getByRole('button', { name: /previous page/i });
    await user.click(prevButton);
    expect(handlePageChange).toHaveBeenCalledWith(2);

    const page5Button = screen.getByRole('button', { name: '5' });
    await user.click(page5Button);
    expect(handlePageChange).toHaveBeenCalledWith(5);
  });

  it('triggers onPageChange when clicking jump-to-first (1) and jump-to-last (totalPages) buttons', async () => {
    const user = userEvent.setup();
    const handlePageChange = vi.fn();

    renderApp(
      <DoctorPagination
        {...defaultProps}
        currentPage={5}
        totalPages={10}
        onPageChange={handlePageChange}
      />,
    );

    const firstPageBtn = screen.getByRole('button', { name: '1' });
    await user.click(firstPageBtn);
    expect(handlePageChange).toHaveBeenCalledWith(1);

    const lastPageBtn = screen.getByRole('button', { name: '10' });
    await user.click(lastPageBtn);
    expect(handlePageChange).toHaveBeenCalledWith(10);
  });

  it('triggers onPageSizeChange when selecting another page size', async () => {
    const user = userEvent.setup();
    const handlePageSizeChange = vi.fn();

    renderApp(
      <DoctorPagination
        {...defaultProps}
        onPageSizeChange={handlePageSizeChange}
      />,
    );

    const combobox = screen.getByRole('combobox');
    await user.click(combobox);

    const option25 = await screen.findByRole('option', { name: '25' });
    await user.click(option25);

    expect(handlePageSizeChange).toHaveBeenCalledWith(25);
  });

  it('disables buttons and select when isLoading is true', () => {
    renderApp(<DoctorPagination {...defaultProps} isLoading={true} />);

    expect(screen.getByRole('combobox')).toHaveAttribute(
      'aria-disabled',
      'true',
    );
    expect(
      screen.getByRole('button', { name: /previous page/i }),
    ).toBeDisabled();
    expect(screen.getByRole('button', { name: /next page/i })).toBeDisabled();
    expect(screen.getByRole('button', { name: '1' })).toBeDisabled();
  });
});
