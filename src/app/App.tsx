import { RouterProvider } from 'react-router';
import { router } from './routes';
import { ThemeProvider } from './components/ThemeProvider';
import { BackgroundAudio } from './components/BackgroundAudio';

export default function App() {
  return (
    <ThemeProvider>
      <BackgroundAudio />
      <RouterProvider router={router} />
    </ThemeProvider>
  );
}
