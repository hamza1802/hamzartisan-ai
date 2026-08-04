import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Header } from '../components/studio/Header';
import { ARCHETYPES } from '../data/archetypes';

describe('Header Component', () => {
  const mockConfig = ARCHETYPES[0].config;
  const mockExport = vi.fn();
  const mockApiKey = vi.fn();
  const mockAudit = vi.fn();
  const mockArchetype = vi.fn();

  it('renders the brand title and Awwwards score badge correctly', () => {
    render(
      <Header
        config={mockConfig}
        onOpenExport={mockExport}
        onOpenApiKey={mockApiKey}
        onOpenAudit={mockAudit}
        onSelectArchetype={mockArchetype}
        hasApiKey={false}
      />
    );

    expect(screen.getByText('HAMZARTISAN')).toBeTruthy();
    expect(screen.getByText(/SOTD/i)).toBeTruthy();
  });

  it('triggers onOpenAudit when audit badge is clicked', () => {
    render(
      <Header
        config={mockConfig}
        onOpenExport={mockExport}
        onOpenApiKey={mockApiKey}
        onOpenAudit={mockAudit}
        onSelectArchetype={mockArchetype}
        hasApiKey={false}
      />
    );

    const auditBtn = screen.getByTitle(/Open Awwwards Design Telemetry Audit/i);
    fireEvent.click(auditBtn);
    expect(mockAudit).toHaveBeenCalledTimes(1);
  });

  it('triggers onOpenExport when export button is clicked', () => {
    render(
      <Header
        config={mockConfig}
        onOpenExport={mockExport}
        onOpenApiKey={mockApiKey}
        onOpenAudit={mockAudit}
        onSelectArchetype={mockArchetype}
        hasApiKey={false}
      />
    );

    const exportBtn = screen.getByText(/EXPORT ATELIER CODE/i);
    fireEvent.click(exportBtn);
    expect(mockExport).toHaveBeenCalledTimes(1);
  });
});
