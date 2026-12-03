import { FormEvent, useState } from 'react';
import { Plus, Search, X } from 'lucide-react';
import { Book, BookFilter } from '../types';

interface BookManagementScreenProps {
  books: Book[];
  activeFilter: BookFilter;
  onFilterChange: (filter: BookFilter) => void;
  onAddBook: (book: Omit<Book, 'available'>) => boolean;
  onIssueBook: (bookId: string) => void;
  onReturnBook: (bookId: string) => void;
}

export default function BookManagementScreen({
  books,
  activeFilter,
  onFilterChange,
  onAddBook,
  onIssueBook,
  onReturnBook,
}: BookManagementScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddFormOpen, setIsAddFormOpen] = useState(false);
  const [newBookId, setNewBookId] = useState('');
  const [newBookName, setNewBookName] = useState('');
  const [newAuthor, setNewAuthor] = useState('');
  const [formError, setFormError] = useState('');
  const [feedbackMessage, setFeedbackMessage] = useState('');

  const filteredBooks = books.filter((book) => {
    if (activeFilter === 'available' && !book.available) return false;
    if (activeFilter === 'issued' && book.available) return false;

    const query = searchQuery.trim().toLowerCase();
    if (!query) return true;

    return (
      book.id.toLowerCase().includes(query) ||
      book.name.toLowerCase().includes(query) ||
      book.author.toLowerCase().includes(query)
    );
  });

  const handleOpenAddForm = () => {
    setFormError('');
    setNewBookId(`B${101 + books.length}`);
    setNewBookName('');
    setNewAuthor('');
    setIsAddFormOpen(true);
  };

  const handleAddSubmit = (e: FormEvent) => {
    e.preventDefault();
    const id = newBookId.trim().toUpperCase();
    const name = newBookName.trim();
    const author = newAuthor.trim();

    if (!id || !name || !author) {
      setFormError('Please fill in Book ID, Book Name, and Author.');
      return;
    }

    const added = onAddBook({ id, name, author });
    if (!added) {
      setFormError(`Book ID "${id}" already exists. Please use a different ID.`);
      return;
    }

    setIsAddFormOpen(false);
    setFormError('');
    setFeedbackMessage(`Added "${name}" (${id}) to the library catalog.`);
  };

  const handleIssue = (book: Book) => {
    onIssueBook(book.id);
    setFeedbackMessage(`Issued "${book.name}" (${book.id}).`);
  };

  const handleReturn = (book: Book) => {
    onReturnBook(book.id);
    setFeedbackMessage(`Returned "${book.name}" (${book.id}).`);
  };

  const screenTitle =
    activeFilter === 'available'
      ? 'Issue Book'
      : activeFilter === 'issued'
        ? 'Return Book'
        : 'Book Management';

  const screenSubtitle =
    activeFilter === 'available'
      ? 'Select an available book below and click Issue Book.'
      : activeFilter === 'issued'
        ? 'Select an issued book below and click Return Book.'
        : 'Search, add, issue, and return books from the college library table.';

  return (
    <section className="mx-auto max-w-6xl px-6 py-10">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-balance text-3xl font-bold tracking-tight text-blue-700">
            {screenTitle}
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">{screenSubtitle}</p>
        </div>

        <button
          type="button"
          onClick={handleOpenAddForm}
          className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-md bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Add Book</span>
        </button>
      </div>

      {isAddFormOpen && (
        <div className="mb-6 rounded-lg border border-blue-200 bg-blue-50/40 p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-blue-700">Add New Book</h2>
            <button
              type="button"
              onClick={() => setIsAddFormOpen(false)}
              aria-label="Close add book form"
              className="cursor-pointer rounded-md p-1.5 text-slate-500 hover:bg-white hover:text-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <form
            onSubmit={handleAddSubmit}
            className="grid grid-cols-1 gap-4 md:grid-cols-3"
          >
            <div>
              <label
                htmlFor="book-id"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                Book ID
              </label>
              <input
                id="book-id"
                type="text"
                value={newBookId}
                onChange={(e) => setNewBookId(e.target.value)}
                placeholder="e.g. B109"
                className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-2 focus:outline-offset-0 focus:outline-blue-700"
              />
            </div>

            <div>
              <label
                htmlFor="book-name"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                Book Name
              </label>
              <input
                id="book-name"
                type="text"
                value={newBookName}
                onChange={(e) => setNewBookName(e.target.value)}
                placeholder="e.g. Computer Architecture"
                className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-2 focus:outline-offset-0 focus:outline-blue-700"
              />
            </div>

            <div>
              <label
                htmlFor="book-author"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                Author
              </label>
              <input
                id="book-author"
                type="text"
                value={newAuthor}
                onChange={(e) => setNewAuthor(e.target.value)}
                placeholder="e.g. John L. Hennessy"
                className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-2 focus:outline-offset-0 focus:outline-blue-700"
              />
            </div>

            {formError && (
              <p
                role="alert"
                className="text-sm font-medium text-red-700 md:col-span-3"
              >
                {formError}
              </p>
            )}

            <div className="flex items-center gap-3 md:col-span-3">
              <button
                type="submit"
                className="cursor-pointer whitespace-nowrap rounded-md bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                Save Book
              </button>
              <button
                type="button"
                onClick={() => setIsAddFormOpen(false)}
                className="cursor-pointer whitespace-nowrap rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors duration-150 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            aria-label="Search Book"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by Book ID, Name, or Author"
            className="w-full rounded-md border border-slate-300 bg-white py-2 pr-3.5 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-2 focus:outline-offset-0 focus:outline-blue-700"
          />
        </div>

        <div
          role="group"
          aria-label="Filter books by availability"
          className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 p-1"
        >
          {(
            [
              { id: 'all', label: 'All Books' },
              { id: 'available', label: 'Available' },
              { id: 'issued', label: 'Issued' },
            ] as const
          ).map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onFilterChange(tab.id)}
                className={`cursor-pointer whitespace-nowrap shrink-0 rounded px-3 py-1.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                  isActive
                    ? 'bg-blue-700 text-white'
                    : 'text-slate-600 hover:bg-white hover:text-blue-700'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {feedbackMessage && (
        <div
          role="status"
          className="mb-5 flex items-center justify-between rounded-md border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm text-blue-800"
        >
          <span>{feedbackMessage}</span>
          <button
            type="button"
            onClick={() => setFeedbackMessage('')}
            aria-label="Dismiss message"
            className="cursor-pointer rounded p-1 text-blue-700 hover:bg-blue-100"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              <th className="px-4 py-3 font-semibold text-blue-700">Book ID</th>
              <th className="px-4 py-3 font-semibold text-blue-700">
                Book Name
              </th>
              <th className="px-4 py-3 font-semibold text-blue-700">Author</th>
              <th className="px-4 py-3 font-semibold text-blue-700">
                Availability
              </th>
              <th className="px-4 py-3 text-right font-semibold text-blue-700">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {filteredBooks.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-4 py-10 text-center text-sm text-slate-600"
                >
                  No books match your current search or filter.
                </td>
              </tr>
            ) : (
              filteredBooks.map((book) => (
                <tr
                  key={book.id}
                  className="transition-colors duration-100 hover:bg-slate-50/70"
                >
                  <td className="px-4 py-3 font-mono font-medium tabular-nums text-slate-800 whitespace-nowrap">
                    {book.id}
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-900">
                    {book.name}
                  </td>
                  <td className="px-4 py-3 text-slate-600">{book.author}</td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span
                      className={`font-medium ${
                        book.available ? 'text-emerald-700' : 'text-amber-700'
                      }`}
                    >
                      {book.available ? 'Available' : 'Issued'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        disabled={!book.available}
                        onClick={() => handleIssue(book)}
                        className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                          book.available
                            ? 'cursor-pointer bg-blue-700 text-white hover:bg-blue-800'
                            : 'cursor-not-allowed border border-slate-200 bg-slate-100 text-slate-400'
                        }`}
                      >
                        Issue Book
                      </button>
                      <button
                        type="button"
                        disabled={book.available}
                        onClick={() => handleReturn(book)}
                        className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                          !book.available
                            ? 'cursor-pointer border border-blue-700 bg-white text-blue-700 hover:bg-blue-50'
                            : 'cursor-not-allowed border border-slate-200 bg-slate-100 text-slate-400'
                        }`}
                      >
                        Return Book
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
