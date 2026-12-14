import { describe, expect, it, vi } from 'vitest';
import { fireEvent, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { DoctorSearchFilterForm } from '@/features/doctors/DoctorSearchFilterForm';
import { renderApp } from '../../helpers/render';
import type { DoctorSearchFilters } from '@/types/doctors';

describe('DoctorSearchFilterForm', () => {
  const initialFilters: DoctorSearchFilters = {
    doctorCode: '',
    doctorNameKanji: '',
    doctorNameKana: '',
    facilityCode: '',
    facilityNameKanji: '',
    facilityNameKana: '',
    prefecture: '',
    specialty: '',
    clinicalDepartment: '',
    position: '',
    graduationUniversity: '',
    includeRetired: false,
    page: 1,
    pageSize: 10,
  };

  it('renders all form input controls with labels', () => {
    renderApp(
      <DoctorSearchFilterForm
        initialFilters={initialFilters}
        onSearch={vi.fn()}
        onClear={vi.fn()}
      />,
    );

    expect(screen.getByLabelText(/Doctor Code/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Doctor Name \(Kanji\)/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Facility Code/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Specialty/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Clinical Department/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Graduation University/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Position/i)).toBeInTheDocument();
    expect(
      screen.getByRole('checkbox', { name: /Include Retired Doctors/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Search/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Clear/i })).toBeInTheDocument();
  });

  it('updates form fields and submits populated filter payload', async () => {
    const user = userEvent.setup();
    const handleSearch = vi.fn();

    renderApp(
      <DoctorSearchFilterForm
        initialFilters={initialFilters}
        onSearch={handleSearch}
        onClear={vi.fn()}
      />,
    );

    fireEvent.change(screen.getByLabelText(/Doctor Code/i), {
      target: { value: 'DOC99' },
    });
    fireEvent.change(screen.getByLabelText(/Doctor Name \(Kanji\)/i), {
      target: { value: '山田太郎' },
    });
    fireEvent.change(screen.getByLabelText(/Facility Code/i), {
      target: { value: 'FAC01' },
    });
    fireEvent.change(screen.getByLabelText(/Specialty/i), {
      target: { value: 'Cardiology' },
    });
    fireEvent.change(screen.getByLabelText(/Clinical Department/i), {
      target: { value: 'Internal Med' },
    });
    fireEvent.change(screen.getByLabelText(/Graduation University/i), {
      target: { value: 'Tokyo Univ' },
    });
    fireEvent.change(screen.getByLabelText(/Position/i), {
      target: { value: 'Professor' },
    });

    const retiredCheckbox = screen.getByRole('checkbox', {
      name: /Include Retired Doctors/i,
    });
    await user.click(retiredCheckbox);

    // Select prefecture
    const prefectureSelect = screen.getByRole('combobox');
    await user.click(prefectureSelect);
    const tokyoOption = await screen.findByRole('option', { name: /Tokyo/i });
    await user.click(tokyoOption);

    const submitBtn = screen.getByRole('button', { name: /Search/i });
    await user.click(submitBtn);

    expect(handleSearch).toHaveBeenCalledWith(
      expect.objectContaining({
        doctorCode: 'DOC99',
        doctorNameKanji: '山田太郎',
        facilityCode: 'FAC01',
        specialty: 'Cardiology',
        clinicalDepartment: 'Internal Med',
        graduationUniversity: 'Tokyo Univ',
        position: 'Professor',
        prefecture: 'Tokyo',
        includeRetired: true,
        page: 1,
      }),
    );
  });

  it('clears all populated fields and calls onClear', async () => {
    const user = userEvent.setup();
    const handleClear = vi.fn();

    renderApp(
      <DoctorSearchFilterForm
        initialFilters={{
          ...initialFilters,
          doctorCode: 'DOC01',
          includeRetired: true,
        }}
        onSearch={vi.fn()}
        onClear={handleClear}
      />,
    );

    const docCodeInput = screen.getByLabelText(/Doctor Code/i);
    expect(docCodeInput).toHaveValue('DOC01');

    const clearBtn = screen.getByRole('button', { name: /Clear/i });
    await user.click(clearBtn);

    expect(docCodeInput).toHaveValue('');
    expect(handleClear).toHaveBeenCalledTimes(1);
  });

  it('disables actions when isLoading is true', () => {
    renderApp(
      <DoctorSearchFilterForm
        initialFilters={initialFilters}
        onSearch={vi.fn()}
        onClear={vi.fn()}
        isLoading={true}
      />,
    );

    expect(screen.getByRole('button', { name: /Clear/i })).toBeDisabled();
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });
});
