import { describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { DoctorTable } from '@/features/doctors/DoctorTable';
import { renderApp } from '../../helpers/render';
import { item } from '../../fixtures/doctors';
import { authState } from '../../fixtures/auth';

vi.mock('@/features/auth/AuthContext', () => ({
  useAuth: vi.fn(() => authState({ canExport: () => true })),
}));

describe('DoctorTable', () => {
  const defaultProps = {
    doctors: [
      item,
      {
        ...item,
        doctorCode: 'D2',
        doctorName: 'Dr. Research',
        usageCategory: 'Research',
        isRetired: true,
      },
      {
        ...item,
        doctorCode: 'D3',
        doctorName: 'Dr. Other',
        usageCategory: 'Other',
        isRetired: false,
      },
    ],
    selectedCodes: ['D1'],
    onSelectCode: vi.fn(),
    onSelectAll: vi.fn(),
    onDeselectAll: vi.fn(),
    totalCount: 3,
    currentPage: 1,
    totalPages: 1,
    pageSize: 10,
    onPageChange: vi.fn(),
    onPageSizeChange: vi.fn(),
    onSort: vi.fn(),
    canExport: true,
  };

  it('renders doctors list with categories', () => {
    renderApp(<DoctorTable {...defaultProps} />);

    expect(screen.getAllByText(item.doctorName).length).toBeGreaterThan(0);
    expect(screen.getAllByText('Dr. Research').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Dr. Other').length).toBeGreaterThan(0);
  });

  it('calls onSelectCode when clicking row checkbox', async () => {
    const user = userEvent.setup();
    const handleSelectCode = vi.fn();

    renderApp(
      <DoctorTable {...defaultProps} onSelectCode={handleSelectCode} />,
    );

    const checkboxes = screen.getAllByRole('checkbox');
    // First is header master, next are row checkboxes
    await user.click(checkboxes[2]!);
    expect(handleSelectCode).toHaveBeenCalledWith('D2');
  });
});
