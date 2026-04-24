import './globals.css';
import { AppStoreProvider } from '@/context/app-store';

export const metadata = {
  title: 'Wiki Brain NTT',
  description: 'Segundo cerebro ejecutivo para gestión profesional'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <AppStoreProvider>{children}</AppStoreProvider>
      </body>
    </html>
  );
}
