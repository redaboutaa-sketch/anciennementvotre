import { createMemoryHistory, createRootRoute, createRouter, RouterProvider } from '@tanstack/react-router';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { KeyChoice } from '@/components/key-choice';

afterEach(() => vi.useRealTimers());

describe('La clé et le coffret', () => {
  it('ouvre la prestation choisie, permet de changer puis referme le coffret', async () => {
    const rootRoute = createRootRoute({ component: KeyChoice });
    const router = createRouter({
      routeTree: rootRoute,
      history: createMemoryHistory({ initialEntries: ['/'] }),
      context: {},
    });
    await router.load();
    render(<RouterProvider router={router} />);

    expect(screen.getByText(/Le coffret s’ouvre avec/)).toBeInTheDocument();
    vi.useFakeTimers();
    fireEvent.click(screen.getByRole('button', { name: 'Choisir : Un objet' }));
    expect(screen.getByText('La clé tourne…')).toBeInTheDocument();

    act(() => vi.advanceTimersByTime(720));
    expect(screen.getByRole('heading', { name: 'Estimation gratuite' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Le vendre' }));
    expect(screen.getByRole('heading', { name: 'Rachat d’antiquités' })).toBeInTheDocument();

    expect(screen.getByRole('link', { name: 'Envoyer ce message' })).toHaveAttribute('href', expect.stringContaining('https://wa.me/33762142467?text='));

    fireEvent.click(screen.getByRole('button', { name: 'Refermer' }));
    expect(screen.getByText(/Le coffret s’ouvre avec/)).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Rachat d’antiquités' })).not.toBeInTheDocument();
  });
});
