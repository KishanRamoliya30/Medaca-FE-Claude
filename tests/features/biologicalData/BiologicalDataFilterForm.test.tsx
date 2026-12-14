import { describe, expect, it, vi } from 'vitest';
import { fireEvent, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BiologicalDataFilterForm } from '@/features/biologicalData/BiologicalDataFilterForm';
import { renderApp } from '../../helpers/render';
import type { BiologicalDataSearchFilters } from '@/types/biologicalData';

describe('BiologicalDataFilterForm', () => {
  const initialFilters: BiologicalDataSearchFilters = {
    productCode: '',
    lotNumber: '',
    manufacturer: '',
    manufacturerCode: '',
    manufacturerName: '',
    testCategory: '',
    lotStatus: '',
    processingStatus: '',
    processingStatusFrom: '',
    processingStatusTo: '',
    productType: '',
    page: 1,
    pageSize: 10,
  };

  it('renders all form input controls and labels', () => {
    renderApp(
      <BiologicalDataFilterForm
        initialFilters={initialFilters}
        onSearch={vi.fn()}
        onClear={vi.fn()}
      />,
    );

    expect(screen.getByText(/Product Code/i)).toBeInTheDocument();
    expect(screen.getByText(/Test Category/i)).toBeInTheDocument();
    expect(screen.getByText(/Processing Status/i)).toBeInTheDocument();
    expect(screen.getByText(/Lot Number/i)).toBeInTheDocument();
    expect(screen.getByText(/Lot Status/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Product Type/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/Manufacturer/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Search/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Clear/i })).toBeInTheDocument();
  });

  it('updates form fields and submits populated filter payload', async () => {
    const user = userEvent.setup();
    const handleSearch = vi.fn();

    renderApp(
      <BiologicalDataFilterForm
        initialFilters={initialFilters}
        onSearch={handleSearch}
        onClear={vi.fn()}
      />,
    );

    const productCodeInput = screen.getByPlaceholderText(/057-01/i);
    fireEvent.change(productCodeInput, { target: { value: '057-01' } });

    const statusFromInput = screen.getByPlaceholderText('From');
    fireEvent.change(statusFromInput, { target: { value: '2020-01-01' } });

    const statusToInput = screen.getByPlaceholderText('To');
    fireEvent.change(statusToInput, { target: { value: '2020-12-31' } });

    const lotInput = screen.getByPlaceholderText('2016-01-18');
    fireEvent.change(lotInput, { target: { value: 'LOT-100' } });

    const mfgCodeInput = screen.getByPlaceholderText('Code');
    fireEvent.change(mfgCodeInput, { target: { value: 'MFG01' } });

    const mfgNameInput = screen.getByPlaceholderText('Manufacturer Name');
    fireEvent.change(mfgNameInput, { target: { value: 'Pharma Corp' } });

    // Select dropdowns
    const comboboxes = screen.getAllByRole('combobox');
    // 0: testCategory, 1: lotStatus, 2: productType
    await user.click(comboboxes[0]!);
    const catOption = await screen.findByRole('option', { name: 'F1990001' });
    await user.click(catOption);

    await user.click(comboboxes[1]!);
    const lotStatusOption = await screen.findByRole('option', {
      name: 'Approved',
    });
    await user.click(lotStatusOption);

    await user.click(comboboxes[2]!);
    const productTypeOption = await screen.findByRole('option', {
      name: 'Vaccine',
    });
    await user.click(productTypeOption);

    const submitBtn = screen.getByRole('button', { name: /Search/i });
    await user.click(submitBtn);

    expect(handleSearch).toHaveBeenCalledWith(
      expect.objectContaining({
        productCode: '057-01',
        processingStatusFrom: '2020-01-01',
        processingStatusTo: '2020-12-31',
        lotNumber: 'LOT-100',
        manufacturerCode: 'MFG01',
        manufacturerName: 'Pharma Corp',
        testCategory: 'F1990001',
        lotStatus: 'Approved',
        productType: 'Vaccine',
        page: 1,
      }),
    );
  });

  it('clears all populated fields and calls onClear', async () => {
    const user = userEvent.setup();
    const handleClear = vi.fn();

    renderApp(
      <BiologicalDataFilterForm
        initialFilters={{
          ...initialFilters,
          productCode: '057-01',
          lotNumber: 'LOT-99',
        }}
        onSearch={vi.fn()}
        onClear={handleClear}
      />,
    );

    const productCodeInput = screen.getByPlaceholderText(/057-01/i);
    expect(productCodeInput).toHaveValue('057-01');

    const clearBtn = screen.getByRole('button', { name: /Clear/i });
    await user.click(clearBtn);

    expect(productCodeInput).toHaveValue('');
    expect(handleClear).toHaveBeenCalledTimes(1);
  });

  it('disables actions when isLoading is true', () => {
    renderApp(
      <BiologicalDataFilterForm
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
