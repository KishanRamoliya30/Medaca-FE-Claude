import { describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FacilityTable } from '@/features/facilities/FacilityTable';
import { renderApp } from '../../helpers/render';
import { item } from '../../fixtures/facilities';
import { authState } from '../../fixtures/auth';

vi.mock('@/features/auth/AuthContext', () => ({
  useAuth: vi.fn(() => authState({ canExport: () => true })),
}));

describe('FacilityTable', () => {
  const defaultProps = {
    facilities: [item],
    selectedCodes: [],
    onSelectCode: vi.fn(),
    onSelectAll: vi.fn(),
    onDeselectAll: vi.fn(),
    totalCount: 1,
    currentPage: 1,
    totalPages: 1,
    pageSize: 10,
    onPageChange: vi.fn(),
    onPageSizeChange: vi.fn(),
    onSort: vi.fn(),
    canExport: true,
  };

  it('renders facility table with rows', () => {
    renderApp(<FacilityTable {...defaultProps} />);

    expect(screen.getByText(item.facilityName)).toBeInTheDocument();
    expect(screen.getByText(item.facilityCode)).toBeInTheDocument();
  });

  it('calls onSelectCode on row selection', async () => {
    const user = userEvent.setup();
    const handleSelectCode = vi.fn();

    renderApp(
      <FacilityTable {...defaultProps} onSelectCode={handleSelectCode} />,
    );

    const checkboxes = screen.getAllByRole('checkbox');
    await user.click(checkboxes[1]!);
    expect(handleSelectCode).toHaveBeenCalledWith(item.facilityCode);
  });
});
