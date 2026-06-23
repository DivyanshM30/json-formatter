import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonFormatter from '@/components/JsonFormatter';

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <JsonFormatter />
      <Footer />
    </main>
  );
}
