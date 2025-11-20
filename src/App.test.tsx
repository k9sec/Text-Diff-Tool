import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App';

describe('App', () => {
  it('renders the application title', () => {
    render(<App />);
    expect(screen.getByText('Text Diff Tool')).toBeDefined();
  });

  it('renders the Chinese subtitle', () => {
    render(<App />);
    expect(screen.getByText('在线文本对比工具')).toBeDefined();
  });
});
