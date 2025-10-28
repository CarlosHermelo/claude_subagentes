import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { F1Ejemplo } from '@/pages/F1Ejemplo';
import * as f1ExemploService from '@/services/f1_exemplo';

// Mock the service
vi.mock('@/services/f1_exemplo');

describe('F1Ejemplo Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders the component with empty state', () => {
    render(<F1Ejemplo />);

    expect(screen.getByPlaceholderText(/ingresa algo/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /enter/i })).toBeInTheDocument();
    expect(screen.getByText(/contenidos enviados:/i)).toBeInTheDocument();
  });

  it('updates input value when user types', async () => {
    const user = userEvent.setup();
    render(<F1Ejemplo />);

    const input = screen.getByPlaceholderText(/ingresa algo/i) as HTMLInputElement;
    await user.type(input, 'Hola mundo');

    expect(input.value).toBe('Hola mundo');
  });

  it('submits content and displays it in the list on successful API call', async () => {
    const user = userEvent.setup();
    const mockResponse = {
      content: 'Hola mundo',
      timestamp: '2024-01-15T10:30:00Z'
    };

    vi.mocked(f1ExemploService.sendContent).mockResolvedValue(mockResponse);

    render(<F1Ejemplo />);

    const input = screen.getByPlaceholderText(/ingresa algo/i);
    const button = screen.getByRole('button', { name: /enter/i });

    await user.type(input, 'Hola mundo');
    await user.click(button);

    await waitFor(() => {
      expect(f1ExemploService.sendContent).toHaveBeenCalledWith('Hola mundo');
      expect(screen.getByText('Hola mundo')).toBeInTheDocument();
    });
  });

  it('submits content on form submit (pressing Enter key)', async () => {
    const user = userEvent.setup();
    const mockResponse = {
      content: 'Test content',
      timestamp: '2024-01-15T10:30:00Z'
    };

    vi.mocked(f1ExemploService.sendContent).mockResolvedValue(mockResponse);

    render(<F1Ejemplo />);

    const input = screen.getByPlaceholderText(/escribe algo/i);

    await user.type(input, 'Test content{Enter}');

    await waitFor(() => {
      expect(f1ExemploService.sendContent).toHaveBeenCalledWith('Test content');
      expect(screen.getByText('Test content')).toBeInTheDocument();
    });
  });

  it('clears input after successful submission', async () => {
    const user = userEvent.setup();
    const mockResponse = {
      content: 'Clear test',
      timestamp: '2024-01-15T10:30:00Z'
    };

    vi.mocked(f1ExemploService.sendContent).mockResolvedValue(mockResponse);

    render(<F1Ejemplo />);

    const input = screen.getByPlaceholderText(/ingresa algo/i) as HTMLInputElement;
    const button = screen.getByRole('button', { name: /enter/i });

    await user.type(input, 'Clear test');
    await user.click(button);

    await waitFor(() => {
      expect(input.value).toBe('');
    });
  });

  it('does not submit when input is empty', async () => {
    const user = userEvent.setup();
    render(<F1Ejemplo />);

    const button = screen.getByRole('button', { name: /enter/i });
    await user.click(button);

    expect(f1ExemploService.sendContent).not.toHaveBeenCalled();
  });

  it('does not submit when input contains only whitespace', async () => {
    const user = userEvent.setup();
    render(<F1Ejemplo />);

    const input = screen.getByPlaceholderText(/ingresa algo/i);
    const button = screen.getByRole('button', { name: /enter/i });

    await user.type(input, '   ');
    await user.click(button);

    expect(f1ExemploService.sendContent).not.toHaveBeenCalled();
  });

  it('displays loading state during API call', async () => {
    const user = userEvent.setup();
    let resolvePromise: (value: any) => void;
    const promise = new Promise((resolve) => {
      resolvePromise = resolve;
    });

    vi.mocked(f1ExemploService.sendContent).mockReturnValue(promise as any);

    render(<F1Ejemplo />);

    const input = screen.getByPlaceholderText(/ingresa algo/i);
    const button = screen.getByRole('button', { name: /enter/i });

    await user.type(input, 'Loading test');
    await user.click(button);

    expect(button).toBeDisabled();

    resolvePromise!({
      content: 'Loading test',
      timestamp: '2024-01-15T10:30:00Z'
    });

    await waitFor(() => {
      expect(button).not.toBeDisabled();
    });
  });

  it('displays error message when API call fails', async () => {
    const user = userEvent.setup();
    vi.mocked(f1ExemploService.sendContent).mockRejectedValue(
      new Error('Network error')
    );

    render(<F1Ejemplo />);

    const input = screen.getByPlaceholderText(/ingresa algo/i);
    const button = screen.getByRole('button', { name: /enter/i });

    await user.type(input, 'Error test');
    await user.click(button);

    await waitFor(() => {
      expect(screen.getByText(/error al enviar el contenido/i)).toBeInTheDocument();
    });
  });

  it('displays multiple items in the list', async () => {
    const user = userEvent.setup();
    const mockResponse1 = {
      content: 'First item',
      timestamp: '2024-01-15T10:30:00Z'
    };
    const mockResponse2 = {
      content: 'Second item',
      timestamp: '2024-01-15T10:31:00Z'
    };

    vi.mocked(f1ExemploService.sendContent)
      .mockResolvedValueOnce(mockResponse1)
      .mockResolvedValueOnce(mockResponse2);

    render(<F1Ejemplo />);

    const input = screen.getByPlaceholderText(/ingresa algo/i);
    const button = screen.getByRole('button', { name: /enter/i });

    await user.type(input, 'First item');
    await user.click(button);

    await waitFor(() => {
      expect(screen.getByText('First item')).toBeInTheDocument();
    });

    await user.type(input, 'Second item');
    await user.click(button);

    await waitFor(() => {
      expect(screen.getByText('First item')).toBeInTheDocument();
      expect(screen.getByText('Second item')).toBeInTheDocument();
    });
  });

  it('displays timestamp for each item', async () => {
    const user = userEvent.setup();
    const mockResponse = {
      content: 'Timestamp test',
      timestamp: '2024-01-15T10:30:00Z'
    };

    vi.mocked(f1ExemploService.sendContent).mockResolvedValue(mockResponse);

    render(<F1Ejemplo />);

    const input = screen.getByPlaceholderText(/ingresa algo/i);
    const button = screen.getByRole('button', { name: /enter/i });

    await user.type(input, 'Timestamp test');
    await user.click(button);

    await waitFor(() => {
      expect(screen.getByText('Timestamp test')).toBeInTheDocument();
      expect(screen.getByText(/2024/)).toBeInTheDocument();
    });
  });

  it('handles special characters correctly', async () => {
    const user = userEvent.setup();
    const specialContent = 'Test @#$% & special chars!';
    const mockResponse = {
      content: specialContent,
      timestamp: '2024-01-15T10:30:00Z'
    };

    vi.mocked(f1ExemploService.sendContent).mockResolvedValue(mockResponse);

    render(<F1Ejemplo />);

    const input = screen.getByPlaceholderText(/ingresa algo/i);
    const button = screen.getByRole('button', { name: /enter/i });

    await user.type(input, specialContent);
    await user.click(button);

    await waitFor(() => {
      expect(f1ExemploService.sendContent).toHaveBeenCalledWith(specialContent);
      expect(screen.getByText(specialContent)).toBeInTheDocument();
    });
  });
});
