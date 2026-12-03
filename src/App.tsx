import { useState } from 'react';
import BookManagementScreen from './components/BookManagementScreen';
import DashboardScreen from './components/DashboardScreen';
import Footer from './components/Footer';
import LoginScreen from './components/LoginScreen';
import Navbar from './components/Navbar';
import { SAMPLE_BOOKS } from './data/sampleBooks';
import { Book, BookFilter, NavSection } from './types';

export default function App() {
  const [loggedInUser, setLoggedInUser] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<NavSection>('home');
  const [books, setBooks] = useState<Book[]>(SAMPLE_BOOKS);

  const handleLogin = (username: string) => {
    setLoggedInUser(username);
    setActiveSection('home');
  };

  const handleLogout = () => {
    setLoggedInUser(null);
    setActiveSection('home');
  };

  const handleAddBook = (newBook: Omit<Book, 'available'>): boolean => {
    const exists = books.some(
      (book) => book.id.toLowerCase() === newBook.id.toLowerCase(),
    );
    if (exists) {
      return false;
    }
    setBooks((prev) => [...prev, { ...newBook, available: true }]);
    return true;
  };

  const handleIssueBook = (bookId: string) => {
    setBooks((prev) =>
      prev.map((book) =>
        book.id === bookId ? { ...book, available: false } : book,
      ),
    );
  };

  const handleReturnBook = (bookId: string) => {
    setBooks((prev) =>
      prev.map((book) =>
        book.id === bookId ? { ...book, available: true } : book,
      ),
    );
  };

  const handleFilterChange = (filter: BookFilter) => {
    if (filter === 'available') {
      setActiveSection('issue');
    } else if (filter === 'issued') {
      setActiveSection('return');
    } else {
      setActiveSection('books');
    }
  };

  if (!loggedInUser) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  const activeBookFilter: BookFilter =
    activeSection === 'issue'
      ? 'available'
      : activeSection === 'return'
        ? 'issued'
        : 'all';

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-800">
      <Navbar
        activeSection={activeSection}
        onNavigate={setActiveSection}
        onLogout={handleLogout}
      />

      <main className="flex-1">
        {activeSection === 'home' ? (
          <DashboardScreen
            username={loggedInUser}
            books={books}
            onNavigate={setActiveSection}
          />
        ) : (
          <BookManagementScreen
            books={books}
            activeFilter={activeBookFilter}
            onFilterChange={handleFilterChange}
            onAddBook={handleAddBook}
            onIssueBook={handleIssueBook}
            onReturnBook={handleReturnBook}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}
