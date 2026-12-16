import { Footer } from './Footer';
import { Navbar } from './Navbar';

export function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-white overflow-x-hidden">
      <Navbar />
      <main className="flex-1 pt-[72px]">{children}</main>
      <Footer />
    </div>
  );
}
