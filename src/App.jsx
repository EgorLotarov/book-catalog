import { useState, useMemo, useEffect } from "react";
import { booksData } from "./data/books";
import Filters from "./components/Filters";
import BookCard from "./components/BookCard";
import "./index.css";

export default function App() {
  const [books, setBooks] = useState(() => {
    const saved = localStorage.getItem("bookCatalog_books");
    return saved ? JSON.parse(saved) : booksData;
  });
  
  const [filters, setFilters] = useState({ 
    search: "", 
    genre: "", 
    minRating: 0,
    sortBy: "rating" 
  });

  useEffect(() => {
    localStorage.setItem("bookCatalog_books", JSON.stringify(books));
  }, [books]);

  const genres = useMemo(() => 
    ["Усі жанри", ...new Set(books.map(b => b.genre))], 
    [books]
  );

  const filteredBooks = useMemo(() => {
    let result = [...books].filter(b => {
      const matchSearch = b.title.toLowerCase().includes(filters.search.toLowerCase()) ||
                          b.author.toLowerCase().includes(filters.search.toLowerCase());
      const matchGenre = !filters.genre || filters.genre === "Усі жанри" || b.genre === filters.genre;
      const matchRating = b.rating >= filters.minRating;
      return matchSearch && matchGenre && matchRating;
    });

    if (filters.sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    } else if (filters.sortBy === "year") {
      result.sort((a, b) => b.year - a.year);
    } else if (filters.sortBy === "pages") {
      result.sort((a, b) => b.pages - a.pages);
    } else if (filters.sortBy === "title") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
  }, [books, filters]);

  const handleAddReview = (bookId, review) => {
    setBooks(prevBooks => {
      return prevBooks.map(book => {
        if (book.id === bookId) {
          const newReviews = [...book.reviews, review];
          const totalRating = newReviews.reduce((sum, r) => sum + r.rating, 0);
          const newRating = parseFloat((totalRating / newReviews.length).toFixed(1));
          
          return {
            ...book,
            reviews: newReviews,
            rating: newRating
          };
        }
        return book;
      });
    });
  };

  return (
    <div className="site">
      <header className="site-header">
        <div className="header-content">
          <div className="logo">BookCatalog</div>
          <div className="search-box">
            <input
              type="text"
              placeholder="Шукати книги, авторів..."
              value={filters.search}
              onChange={e => setFilters(f => ({ ...f, search: e.target.value }))}
            />
          </div>
        </div>
      </header>

      <main className="main-content">
        <h1 className="page-title">Каталог книг</h1>

        <Filters 
          filters={filters} 
          setFilters={setFilters} 
          genres={genres}
          totalBooks={filteredBooks.length}
        />

        <div className="books-list">
          {filteredBooks.length > 0 ? (
            filteredBooks.map(book => (
              <BookCard 
                key={book.id} 
                book={book} 
                onAddReview={handleAddReview}
              />
            ))
          ) : (
            <div className="empty-state">
              <h3>Книг не знайдено</h3>
              <p>Спробуйте змінити параметри пошуку</p>
            </div>
          )}
        </div>
      </main>

      <footer className="site-footer">
        <p>2024 BookCatalog</p>
      </footer>
    </div>
  );
}