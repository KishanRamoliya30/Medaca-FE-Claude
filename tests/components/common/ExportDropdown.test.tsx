import { describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ExportDropdown } from '@/components/common/ExportDropdown';
import { renderApp } from '../../helpers/render';

describe('ExportDropdown component', () => {
  it('opens menu and selects CSV format', async () => {
    const user = userEvent.setup();
    const handleExport = vi.fn();

    renderApp(<ExportDropdown label="Export Data" onExport={handleExport} />);

    const triggerBtn = screen.getByRole('button', { name: /Export Data/i });
    expect(triggerBtn).toBeInTheDocument();

    await user.click(triggerBtn);

    const csvItem = await screen.findByRole('menuitem', { name: /csv/i });
    await user.click(csvItem);

    expect(handleExport).toHaveBeenCalledWith('csv');
  });

  it('opens menu and selects Excel format (xlsx)', async () => {
    const user = userEvent.setup();
    const handleExport = vi.fn();

    renderApp(<ExportDropdown label="Export Data" onExport={handleExport} />);

    const triggerBtn = screen.getByRole('button', { name: /Export Data/i });
    await user.click(triggerBtn);

    const excelItem = await screen.findByRole('menuitem', { name: /excel/i });
    await user.click(excelItem);

    expect(handleExport).toHaveBeenCalledWith('xlsx');
  });

  it('disables trigger button when disabled or isExporting is true', () => {
    const { unmount } = renderApp(
      <ExportDropdown label="Export" onExport={vi.fn()} disabled />,
    );
    expect(screen.getByRole('button', { name: /Export/i })).toBeDisabled();

    unmount();

    renderApp(<ExportDropdown label="Export" onExport={vi.fn()} isExporting />);
    expect(screen.getByRole('button', { name: /Export/i })).toBeDisabled();
  });
});
