import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import App from '../App';
import { CustomCursor } from '../components/CustomCursor';
import { PROFILE } from '../data/portfolioData';

vi.mock('../components/HeroScene', () => ({
  default: () => <div data-testid="hero-3d-scene">3D Scene Mock</div>,
}));

function mockMatchMedia(overrides: Record<string, boolean>) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    configurable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: Boolean(overrides[query]),
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
}

describe('Portfolio App', () => {
  beforeEach(() => {
    mockMatchMedia({ '(pointer: fine)': true, '(pointer: coarse)': false });
  });

  it('renders Samarth Patil hero identity, CTAs, profile links, and no resume buttons', () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 1, name: /Samarth Patil/i })).toBeInTheDocument();
    expect(screen.getByText(/Software Engineering Student & AI\/ML Enthusiast/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Explore Projects/i })).toHaveAttribute('href', '#projects');

    expect(screen.queryByRole('link', { name: /Resume/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Resume/i })).not.toBeInTheDocument();
    expect(screen.queryByText(/Download Resume/i)).not.toBeInTheDocument();

    const githubLinks = screen.getAllByRole('link', { name: /GitHub/i });
    expect(githubLinks).toHaveLength(2);
    for (const link of githubLinks) {
      expect(link).toHaveAttribute('href', 'https://github.com/samarth0-tech');
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }

    const linkedinLinks = screen.getAllByRole('link', { name: /LinkedIn/i });
    expect(linkedinLinks).toHaveLength(2);
    for (const link of linkedinLinks) {
      expect(link).toHaveAttribute('href', 'https://www.linkedin.com/in/samarthvpatil');
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }
  });

  it('toggles mobile navigation menu with accessible aria-expanded state and no resume link', async () => {
    const user = userEvent.setup();
    render(<App />);

    const menuButton = screen.getByRole('button', { name: /Open navigation menu/i });
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');

    await user.click(menuButton);
    expect(menuButton).toHaveAttribute('aria-expanded', 'true');
    const mobileMenu = document.getElementById('mobile-nav-menu')!;
    expect(mobileMenu).toBeInTheDocument();
    expect(within(mobileMenu).queryByRole('link', { name: /Resume/i })).not.toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');
  });

  it('displays VIT Vellore education, CGPA 8.5, and Vellore location', () => {
    render(<App />);

    const aboutSection = document.getElementById('about')!;
    expect(within(aboutSection).getByRole('heading', { name: 'VIT Vellore' })).toBeInTheDocument();
    expect(within(aboutSection).getByText('Integrated M.Tech in Software Engineering')).toBeInTheDocument();
    expect(within(aboutSection).getByText('Jul 2024 – Jul 2029')).toBeInTheDocument();
    expect(within(aboutSection).getByText('8.5')).toBeInTheDocument();
    expect(within(aboutSection).getByText('Vellore, India')).toBeInTheDocument();
    expect(screen.queryByText(/Indore, India/i)).not.toBeInTheDocument();
  });

  it('displays only CodeMentor AI in the Projects section with the correct repository link', () => {
    render(<App />);

    const projectsSection = document.getElementById('projects')!;
    expect(within(projectsSection).getByRole('heading', { name: 'CodeMentor AI' })).toBeInTheDocument();
    expect(
      within(projectsSection).getByText(
        'AI-Powered Coding Interview Preparation and Online Assessment Platform'
      )
    ).toBeInTheDocument();

    expect(within(projectsSection).queryByRole('heading', { name: 'API Monitor' })).not.toBeInTheDocument();
    expect(within(projectsSection).queryByRole('heading', { name: 'AI Dependency' })).not.toBeInTheDocument();
    expect(within(projectsSection).queryByRole('heading', { name: 'Defect Prediction' })).not.toBeInTheDocument();

    const repoLinks = within(projectsSection).getAllByRole('link', { name: /View Repository/i });
    expect(repoLinks).toHaveLength(1);
    expect(repoLinks[0]).toHaveAttribute('href', 'https://github.com/samarth0-tech/codementor_ai');
    expect(repoLinks[0]).toHaveAttribute('target', '_blank');
    expect(repoLinks[0]).toHaveAttribute('rel', 'noopener noreferrer');

    const liveDemoLinks = within(projectsSection).getAllByRole('link', { name: /Live Demo/i });
    expect(liveDemoLinks).toHaveLength(1);
    expect(liveDemoLinks[0]).toHaveAttribute('href', 'https://codementor-web-urws.onrender.com/');
    expect(liveDemoLinks[0]).toHaveAttribute('target', '_blank');
    expect(liveDemoLinks[0]).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('uses Samarth Patil Gmail compose URL and Copy Email action', async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    render(<App />);

    expect(document.querySelector('form')).toBeNull();
    expect(screen.getByText('samarthvpatil2005@gmail.com')).toBeInTheDocument();

    const emailLink = screen.getByRole('link', { name: /Email Me/i });
    expect(emailLink).toHaveAttribute(
      'href',
      'https://mail.google.com/mail/?view=cm&fs=1&to=samarthvpatil2005@gmail.com&su=Portfolio%20Inquiry'
    );
    expect(emailLink).toHaveAttribute('target', '_blank');
    expect(emailLink).toHaveAttribute('rel', 'noopener noreferrer');

    const copyBtn = screen.getByRole('button', { name: /Copy Email/i });
    await user.click(copyBtn);

    expect(writeText).toHaveBeenCalledWith(PROFILE.email);
    expect(screen.getByRole('button', { name: /Copied!/i })).toBeInTheDocument();
    expect(
      screen.getByText('Copied samarthvpatil2005@gmail.com to your clipboard.')
    ).toBeInTheDocument();
  });

  it('preserves all six original skill categories and skills', () => {
    render(<App />);

    const skillsSection = document.getElementById('skills')!;
    for (const heading of [
      'Programming Languages',
      'Frontend Development',
      'Backend Development',
      'Artificial Intelligence & ML',
      'Databases',
      'Developer Tools',
    ]) {
      expect(within(skillsSection).getByRole('heading', { name: heading })).toBeInTheDocument();
    }

    for (const skill of ['Java', 'Python', 'FastAPI', 'Spring Boot', 'CodeBERT', 'PostgreSQL', 'Docker']) {
      expect(within(skillsSection).getByText(skill)).toBeInTheDocument();
    }
  });

  it('renders CustomCursor on fine pointers with click ripple and disables on touch or reduced motion', () => {
    const { unmount } = render(<CustomCursor />);
    expect(screen.getByTestId('custom-cursor')).toBeInTheDocument();
    expect(document.body).toHaveClass('custom-cursor-active');

    fireEvent.mouseDown(window, { clientX: 120, clientY: 160 });
    expect(document.querySelector('.cursor-ripple')).toBeInTheDocument();
    unmount();

    mockMatchMedia({ '(pointer: fine)': false, '(pointer: coarse)': true });
    const touchRender = render(<CustomCursor />);
    expect(screen.queryByTestId('custom-cursor')).not.toBeInTheDocument();
    touchRender.unmount();

    mockMatchMedia({
      '(pointer: fine)': true,
      '(pointer: coarse)': false,
      '(prefers-reduced-motion: reduce)': true,
    });
    render(<CustomCursor />);
    expect(screen.queryByTestId('custom-cursor')).not.toBeInTheDocument();
  });
});
