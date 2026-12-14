import { describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BiologicalDataTable } from '@/features/biologicalData/BiologicalDataTable';
import { renderApp } from '../../helpers/render';
import { item } from '../../fixtures/biologicalData';
import { authState } from '../../fixtures/auth';

vi.mock('@/features/auth/AuthContext', () => ({
  useAuth: vi.fn(() => authState({ canExport: () => true })),
}));

describe('BiologicalDataTable', () => {
  const defaultProps = {
    records: [item],
    selectedManagementNos: [],
    onSelectManagementNo: vi.fn(),
    onSelectAll: vi.fn(),
    onDeselectAll: vi.fn(),
    totalCount: 1,
    currentPage: 1,
    totalPages: 1,
    pageSize: 10,
    onPageChange: vi.fn(),
    onPageSizeChange: vi.fn(),
  };

  it('renders biological data table with rows', () => {
    renderApp(<BiologicalDataTable {...defaultProps} />);

    expect(screen.getAllByText(item.productName).length).toBeGreaterThan(0);
    expect(screen.getAllByText(item.lotNumber).length).toBeGreaterThan(0);
  });

  it('calls onSelectManagementNo on row checkbox click', async () => {
    const user = userEvent.setup();
    const handleSelectNo = vi.fn();

    renderApp(
      <BiologicalDataTable
        {...defaultProps}
        onSelectManagementNo={handleSelectNo}
      />,
    );

    const checkboxes = screen.getAllByRole('checkbox');
    await user.click(checkboxes[1]!);
    expect(handleSelectNo).toHaveBeenCalledWith(item.managementNo);
  });
});
