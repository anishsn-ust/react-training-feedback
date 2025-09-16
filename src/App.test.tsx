import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import App from './App'
import { describe, expect, it, vitest } from 'vitest'

// Mock useFetch
vitest.mock('./hooks/useFetch', () => ({
  useFetch: (url: string) => {
    if (url.endsWith('/1')) {
      return { data: { id: 1, title: 'Test Todo' }, loading: false, error: null };
    }
    if (url.endsWith('/error')) {
      return { data: null, loading: false, error: 'Fetch error' };
    }
    return { data: null, loading: true, error: null };
  }
}));

describe('App', () => {
  it('renders title and input', () => {
    render(<App />);
    expect(screen.getByText(/Fetch Data Example/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Enter todo id/i)).toBeInTheDocument();
  });

  it('shows loading state', () => {
    render(<App />);
    expect(screen.queryByText(/Loading.../i)).not.toBeNull();
  });

  it('shows error state', () => {
    render(<App />);
    fireEvent.change(screen.getByPlaceholderText(/Enter todo id/i), { target: { value: 'error' } });
    expect(screen.getByText(/Error: Fetch error/i)).toBeInTheDocument();
  });

  it('shows todo data for valid id', async () => {
    render(<App />);
    fireEvent.change(screen.getByPlaceholderText(/Enter todo id/i), { target: { value: '1' } });
    await waitFor(() => expect(screen.getByText(/Todo:/i)).toBeInTheDocument());
    expect(screen.getByText(/1 Test Todo/i)).toBeInTheDocument();
  });


})