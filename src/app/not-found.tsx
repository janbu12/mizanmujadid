import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import NotFoundContent from '@/components/NotFoundContent';

export default function NotFound() {
  return (
    <main style={{ backgroundColor: 'var(--bg-primary)', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <NotFoundContent />
      <Footer />
    </main>
  );
}
