import { describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  MedacaDataTable,
  type MedacaColumn,
} from '@/components/table/MedacaDataTable';
import { renderApp } from '../../helpers/render';

interface SampleItem {
  id: string;
  name: string;
  code: string;
}

describe('MedacaDataTable', () => {
  const columns: MedacaColumn<SampleItem>[] = [
    { key: 'name', title: 'Name', render: (item) => item.name },
    { key: 'code', title: 'Code', render: (item) => item.code },
  ];

  const data: SampleItem[] = [
    { id: '1', name: 'Dr. Alpha', code: 'A100' },
    { id: '2', name: 'Dr. Beta', code: 'B200' },
  ];

  const defaultProps = {
    columns,
    data,
    keyExtractor: (item: SampleItem) => item.id,
  };

  it('renders table headers and rows of data', () => {
    renderApp(<MedacaDataTable {...defaultProps} />);

    expect(screen.getByText('Name')).toBeInTheDocument();
    expect(screen.getByText('Code')).toBeInTheDocument();
    expect(screen.getByText('Dr. Alpha')).toBeInTheDocument();
    expect(screen.getByText('Dr. Beta')).toBeInTheDocument();
  });

  it('renders selectable checkboxes and triggers onSelectKey', async () => {
    const user = userEvent.setup();
    const handleSelectKey = vi.fn();

    renderApp(
      <MedacaDataTable
        {...defaultProps}
        selectable
        selectedKeys={['1']}
        onSelectKey={handleSelectKey}
      />,
    );

    const checkboxes = screen.getAllByRole('checkbox');
    expect(checkboxes.length).toBe(3); // 1 header master + 2 row checkboxes
    expect(checkboxes[1]).toBeChecked(); // row 1
    expect(checkboxes[2]).not.toBeChecked(); // row 2

    await user.click(checkboxes[2]!);
    expect(handleSelectKey).toHaveBeenCalledWith('2');
  });

  it('handles master checkbox select-all and deselect-all', async () => {
    const user = userEvent.setup();
    const handleSelectAll = vi.fn();
    const handleDeselectAll = vi.fn();

    const { unmount } = renderApp(
      <MedacaDataTable
        {...defaultProps}
        selectable
        selectedKeys={[]}
        onSelectAll={handleSelectAll}
        onDeselectAll={handleDeselectAll}
      />,
    );

    const masterCheckbox = screen.getAllByRole('checkbox')[0]!;
    await user.click(masterCheckbox);
    expect(handleSelectAll).toHaveBeenCalledTimes(1);

    unmount();

    renderApp(
      <MedacaDataTable
        {...defaultProps}
        selectable
        selectedKeys={['1', '2']}
        onSelectAll={handleSelectAll}
        onDeselectAll={handleDeselectAll}
      />,
    );

    const checkedMasterCheckbox = screen.getAllByRole('checkbox')[0]!;
    expect(checkedMasterCheckbox).toBeChecked();
    await user.click(checkedMasterCheckbox);
    expect(handleDeselectAll).toHaveBeenCalledTimes(1);
  });

  it('renders loading text when isLoading is true', () => {
    renderApp(
      <MedacaDataTable
        {...defaultProps}
        isLoading
        loadingText="Fetching records..."
      />,
    );

    expect(screen.getByText('Fetching records...')).toBeInTheDocument();
    expect(screen.queryByText('Dr. Alpha')).not.toBeInTheDocument();
  });

  it('renders empty text when data is empty and not loading', () => {
    renderApp(
      <MedacaDataTable
        {...defaultProps}
        data={[]}
        emptyText="No matching doctors found."
      />,
    );

    expect(screen.getByText('No matching doctors found.')).toBeInTheDocument();
  });

  it('renders export options and calls onExportAll / onExportSelected', async () => {
    const user = userEvent.setup();
    const handleExportAll = vi.fn();
    const handleExportSelected = vi.fn();

    renderApp(
      <MedacaDataTable
        {...defaultProps}
        selectedKeys={['1']}
        exportOptions={{
          onExportAll: handleExportAll,
          onExportSelected: handleExportSelected,
          allLabel: 'Export All Doctors',
          selectedLabel: 'Export Selected Doctors',
        }}
      />,
    );

    const exportAllBtn = screen.getByRole('button', {
      name: /Export All Doctors/i,
    });
    await user.click(exportAllBtn);
    const csvOption = await screen.findByRole('menuitem', { name: /csv/i });
    await user.click(csvOption);
    expect(handleExportAll).toHaveBeenCalledWith('csv');

    const exportSelectedBtn = screen.getByRole('button', {
      name: /Export Selected Doctors/i,
    });
    await user.click(exportSelectedBtn);
    const excelOption = await screen.findByRole('menuitem', { name: /excel/i });
    await user.click(excelOption);
    expect(handleExportSelected).toHaveBeenCalledWith('xlsx');
  });

  it('renders mobile card view when mobileCardRender is provided', () => {
    renderApp(
      <MedacaDataTable
        {...defaultProps}
        mobileCardRender={(item) => (
          <div data-testid={`mobile-card-${item.id}`}>Mobile: {item.name}</div>
        )}
      />,
    );

    expect(screen.getByTestId('mobile-card-1')).toHaveTextContent(
      'Mobile: Dr. Alpha',
    );
    expect(screen.getByTestId('mobile-card-2')).toHaveTextContent(
      'Mobile: Dr. Beta',
    );
  });

  it('calls onSelectKey through mobileCardRender toggle callback', async () => {
    const user = userEvent.setup();
    const handleSelectKey = vi.fn();

    renderApp(
      <MedacaDataTable
        {...defaultProps}
        onSelectKey={handleSelectKey}
        mobileCardRender={(item, _isSelected, toggleSelect) => (
          <button
            data-testid={`mobile-select-${item.id}`}
            onClick={toggleSelect}
          >
            Select {item.name}
          </button>
        )}
      />,
    );

    const mobileBtn = screen.getByTestId('mobile-select-1');
    await user.click(mobileBtn);
    expect(handleSelectKey).toHaveBeenCalledWith('1');
  });
});
