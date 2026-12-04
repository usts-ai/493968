import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('affiche la marque Afrikana', () => {
  render(<App />);
  const brands = screen.getAllByText(/Afrikana/i);
  expect(brands.length).toBeGreaterThan(0);
});
