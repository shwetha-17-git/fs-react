import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { StudentProvider } from './context/StudentContext';
import App from './App';

test('renders EduTrack brand', () => {
  render(
    <BrowserRouter>
      <StudentProvider>
        <App />
      </StudentProvider>
    </BrowserRouter>
  );
  const brandElement = screen.getByText(/EduTrack/i);
  expect(brandElement).toBeInTheDocument();
});
