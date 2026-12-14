import { describe, expect, it, vi } from 'vitest';
import { fireEvent, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FacilitySearchFilterForm } from '@/features/facilities/FacilitySearchFilterForm';
import { renderApp } from '../../helpers/render';
import type { FacilitySearchFilters } from '@/types/facilities';

describe('FacilitySearchFilterForm', () => {
  const initialFilters: FacilitySearchFilters = {
    facilityCode: '',
    facilityName: '',
    postalCode: '',
    address: '',
    prefecture: '',
    phoneNumber: '',
    classification: '',
    page: 1,
    pageSize: 10,
  };

  it('renders all form input controls and labels', () => {
    renderApp(
      <FacilitySearchFilterForm
        initialFilters={initialFilters}
        onSearch={vi.fn()}
        onClear={vi.fn()}
      />,
    );

    expect(screen.getByLabelText(/Facility Code/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Postal Code/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Facility Name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Phone Number/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Search/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Clear/i })).toBeInTheDocument();
  });

  it('updates form fields and submits populated filter payload', async () => {
    const user = userEvent.setup();
    const handleSearch = vi.fn();

    renderApp(
      <FacilitySearchFilterForm
        initialFilters={initialFilters}
        onSearch={handleSearch}
        onClear={vi.fn()}
      />,
    );

    fireEvent.change(screen.getByLabelText(/Facility Code/i), {
      target: { value: 'FAC001' },
    });
    fireEvent.change(screen.getByLabelText(/Postal Code/i), {
      target: { value: '100-0001' },
    });
    fireEvent.change(screen.getByLabelText(/Facility Name/i), {
      target: { value: 'Central Hospital' },
    });
    fireEvent.change(screen.getByLabelText(/Address/i), {
      target: { value: 'Chiyoda-ku' },
    });
    fireEvent.change(screen.getByLabelText(/Phone Number/i), {
      target: { value: '03-1234-5678' },
    });

    // Select prefecture
    const comboboxes = screen.getAllByRole('combobox');
    const prefectureSelect = comboboxes[0]!;
    await user.click(prefectureSelect);
    const tokyoOption = await screen.findByRole('option', { name: /Tokyo/i });
    await user.click(tokyoOption);

    // Select classification
    const classSelect = comboboxes[1]!;
    await user.click(classSelect);
    const generalOption = await screen.findByRole('option', {
      name: /General/i,
    });
    await user.click(generalOption);

    const submitBtn = screen.getByRole('button', { name: /Search/i });
    await user.click(submitBtn);

    expect(handleSearch).toHaveBeenCalledWith(
      expect.objectContaining({
        facilityCode: 'FAC001',
        postalCode: '100-0001',
        facilityName: 'Central Hospital',
        address: 'Chiyoda-ku',
        phoneNumber: '03-1234-5678',
        prefecture: 'Tokyo',
        classification: 'General',
        page: 1,
      }),
    );
  });

  it('clears all populated fields and calls onClear', async () => {
    const user = userEvent.setup();
    const handleClear = vi.fn();

    renderApp(
      <FacilitySearchFilterForm
        initialFilters={{
          ...initialFilters,
          facilityCode: 'FAC99',
          facilityName: 'Tokyo Clinic',
        }}
        onSearch={vi.fn()}
        onClear={handleClear}
      />,
    );

    const facCodeInput = screen.getByLabelText(/Facility Code/i);
    expect(facCodeInput).toHaveValue('FAC99');

    const clearBtn = screen.getByRole('button', { name: /Clear/i });
    await user.click(clearBtn);

    expect(facCodeInput).toHaveValue('');
    expect(handleClear).toHaveBeenCalledTimes(1);
  });

  it('disables actions when isLoading is true', () => {
    renderApp(
      <FacilitySearchFilterForm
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
