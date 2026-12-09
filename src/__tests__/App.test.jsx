import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup, waitFor } from '@testing-library/react';
import App from '../App';
import WoodVarieties from '../components/WoodVarieties';
import Gallery from '../components/Gallery';
import ContactCTA from '../components/ContactCTA';
import { BUSINESS_INFO, WOOD_VARIETIES, GALLERY_IMAGES } from '../data/woodData';

function mockMatchMedia(matchesMobile) {
  window.matchMedia = vi.fn().mockImplementation((query) => ({
    matches: query.includes('max-width: 639px') ? matchesMobile : false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn()
  }));
}

describe('Ayyappa Wood Shop Application', () => {
  beforeEach(() => {
    mockMatchMedia(false);
    vi.spyOn(window, 'open').mockImplementation(() => null);
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    document.body.style.overflow = '';
  });

  it('preserves authentic business data, wood varieties, and gallery records', () => {
    expect(BUSINESS_INFO.name).toBe('Ayyappa WoodShop');
    expect(BUSINESS_INFO.location.fullAddress).toBe(
      '56MR+VWQ, Panavilai, Colachel, Tamil Nadu 629251'
    );
    expect(BUSINESS_INFO.phoneNumbers.map((p) => p.raw)).toEqual([
      '9442307813',
      '6382302016'
    ]);
    expect(WOOD_VARIETIES).toHaveLength(6);
    expect(WOOD_VARIETIES.map((w) => w.name)).toEqual([
      'Teak Wood',
      'Malaysian Vengai Wood',
      'Jackfruit Wood',
      'Naattu Vengai Wood',
      'Neem Wood',
      'Other Timber Varieties'
    ]);
    expect(GALLERY_IMAGES).toHaveLength(12);
  });

  it('renders the full landing page with all navigation links and sections', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { level: 1, name: /Quality Wood for Every Craft\./i })
    ).toBeInTheDocument();

    const nav = screen.getByRole('navigation', { name: 'Main Navigation' });
    ['Home', 'About Us', 'Wood Varieties', 'Why Us', 'Shop Gallery', 'Contact & Inquiry'].forEach(
      (label) => {
        expect(nav).toHaveTextContent(label);
      }
    );

    expect(
      screen.getByRole('heading', { name: /Why Local Customers Rely on Ayyappa WoodShop/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Ayyappa Wood Shop Gallery/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Visit Our Timber Shop Yard/i })
    ).toBeInTheDocument();
  });

  it('opens the full-details modal sheet on mobile when clicking a wood variety card', async () => {
    mockMatchMedia(true);
    render(<WoodVarieties />);

    const teakButton = screen.getByRole('button', {
      name: /View full details for Teak Wood/i
    });
    fireEvent.click(teakButton);

    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
    expect(dialog).toHaveTextContent('Teak Wood');
    expect(dialog).toHaveTextContent(WOOD_VARIETIES[0].description);

    const inquireBtn = screen.getByRole('button', { name: /Inquire via WhatsApp/i });
    fireEvent.click(inquireBtn);
    expect(window.open).toHaveBeenCalledWith(
      expect.stringContaining('https://wa.me/919442307813'),
      '_blank',
      'noopener,noreferrer'
    );

    fireEvent.click(screen.getByRole('button', { name: /Close wood details/i }));
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
  });

  it('filters gallery photos and opens/closes the lightbox viewer', async () => {
    render(<Gallery />);

    const sawnPlanksBtn = screen.getByRole('button', { name: 'Sawn Planks' });
    fireEvent.click(sawnPlanksBtn);
    expect(sawnPlanksBtn).toHaveClass('active');

    const firstFilteredPhoto = screen.getAllByAltText('Sawn Planks Stack')[0];
    fireEvent.click(firstFilteredPhoto.closest('.marquee-item-card'));

    const lightbox = screen.getByRole('dialog', { name: /Image Lightbox Viewer/i });
    expect(lightbox).toBeInTheDocument();
    expect(lightbox).toHaveTextContent('1 of 4');

    fireEvent.click(screen.getByRole('button', { name: /Next image/i }));
    expect(lightbox).toHaveTextContent('2 of 4');

    fireEvent.click(screen.getByRole('button', { name: /Close lightbox/i }));
    await waitFor(() => {
      expect(
        screen.queryByRole('dialog', { name: /Image Lightbox Viewer/i })
      ).not.toBeInTheDocument();
    });
  });

  it('submits the WhatsApp inquiry form and shows confirmation state', () => {
    render(<ContactCTA />);

    fireEvent.change(screen.getByLabelText(/Your Name/i), {
      target: { value: 'Ramesh Kumar' }
    });
    fireEvent.change(screen.getByLabelText(/Phone \/ WhatsApp Number/i), {
      target: { value: '9876543210' }
    });
    fireEvent.change(screen.getByLabelText(/Wood Variety Needed/i), {
      target: { value: 'Jackfruit Wood' }
    });
    fireEvent.change(screen.getByLabelText(/Project \/ Wood Details/i), {
      target: { value: 'Entrance door frame timber' }
    });

    fireEvent.click(screen.getByRole('button', { name: /Send Inquiry on WhatsApp/i }));

    expect(window.open).toHaveBeenCalledWith(
      expect.stringContaining('Jackfruit%20Wood'),
      '_blank',
      'noopener,noreferrer'
    );
    expect(screen.getByText('Inquiry Prepared!')).toBeInTheDocument();
  });
});
