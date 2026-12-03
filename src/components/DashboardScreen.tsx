import { ArrowRight, BookCheck, BookCopy, BookOpenCheck } from 'lucide-react';
import { Book, NavSection } from '../types';

interface DashboardScreenProps {
  username: string;
  books: Book[];
  onNavigate: (section: NavSection) => void;
}

export default function DashboardScreen({
  username,
  books,
  onNavigate,
}: DashboardScreenProps) {
  const totalBooks = books.length;
  const availableBooks = books.filter((book) => book.available).length;
  const issuedBooks = books.filter((book) => !book.available).length;

  const summaryItems = [
    {
      label: 'Total Books',
      value: totalBooks,
      description: 'Total books registered in the library catalog',
      icon: BookCopy,
    },
    {
      label: 'Available Books',
      value: availableBooks,
      description: 'Books currently ready to be issued',
      icon: BookCheck,
    },
    {
      label: 'Issued Books',
      value: issuedBooks,
      description: 'Books currently borrowed by students',
      icon: BookOpenCheck,
    },
  ];

  const quickLinks: {
    section: NavSection;
    title: string;
    description: string;
    buttonLabel: string;
  }[] = [
    {
      section: 'books',
      title: 'Books Catalog',
      description: 'View all library books, search titles, or add a new book.',
      buttonLabel: 'Open Books',
    },
    {
      section: 'issue',
      title: 'Issue Book',
      description: 'Browse available books and issue a copy to a student.',
      buttonLabel: 'Issue Book',
    },
    {
      section: 'return',
      title: 'Return Book',
      description: 'View currently issued books and mark them as returned.',
      buttonLabel: 'Return Book',
    },
  ];

  return (
    <section className="mx-auto max-w-6xl px-6 py-10">
      <div className="mb-8 border-b border-slate-200 pb-6">
        <h1 className="text-balance text-3xl font-bold tracking-tight text-blue-700">
          Welcome, {username}
        </h1>
        <p className="mt-2 max-w-2xl text-base text-slate-600">
          Welcome to the College Library Management System. Check current book
          counts below or use the navigation links to manage, issue, and return
          books.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {summaryItems.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="rounded-lg border border-slate-200 bg-white p-6"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-blue-700">
                  {item.label}
                </h2>
                <Icon className="h-5 w-5 text-blue-700" aria-hidden="true" />
              </div>
              <p className="mt-3 font-mono text-4xl font-semibold tabular-nums text-slate-900">
                {item.value}
              </p>
              <p className="mt-2 text-sm text-slate-600">{item.description}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-10">
        <h2 className="mb-4 text-xl font-bold text-blue-700">
          Library Navigation
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {quickLinks.map((link) => (
            <div
              key={link.section}
              className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-6"
            >
              <div>
                <h3 className="text-base font-semibold text-blue-700">
                  {link.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  {link.description}
                </p>
              </div>
              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => onNavigate(link.section)}
                  className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-md bg-blue-700 px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  <span>{link.buttonLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
