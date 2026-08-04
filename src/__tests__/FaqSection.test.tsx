import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FaqSection } from '../components/canvas/sections/FaqSection';
import { ARCHETYPES } from '../data/archetypes';

describe('FaqSection Component', () => {
  const mockConfig = ARCHETYPES[0].config;
  const mockSection = {
    id: 'faq-1',
    type: 'faq' as const,
    visible: true,
    badge: 'Artisan FAQ',
    title: 'Frequently Conceived Questions',
    subtitle: 'Everything about our atelier engineering.',
    items: [
      {
        id: 'fq-1',
        title: 'Is this built for Awwwards standards?',
        description: 'Yes, every detail is engineered for visual elegance and performance.'
      }
    ]
  };

  it('renders section title and accordion items', () => {
    render(
      <FaqSection
        section={mockSection}
        palette={mockConfig.palette}
        fontPairing={mockConfig.fontPairing}
      />
    );

    expect(screen.getByText('Frequently Conceived Questions')).toBeTruthy();
    expect(screen.getByText('Is this built for Awwwards standards?')).toBeTruthy();
  });

  it('expands accordion answer when question title is clicked', () => {
    render(
      <FaqSection
        section={mockSection}
        palette={mockConfig.palette}
        fontPairing={mockConfig.fontPairing}
      />
    );

    const questionBtn = screen.getByText('Is this built for Awwwards standards?');
    expect(screen.getByText(/Yes, every detail is engineered/i)).toBeTruthy();

    fireEvent.click(questionBtn);
    expect(screen.queryByText(/Yes, every detail is engineered/i)).toBeNull();
  });
});
