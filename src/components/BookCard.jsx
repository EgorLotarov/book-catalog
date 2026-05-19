import { useState } from "react";
import ReviewSection from "./ReviewSection";

function Star({ filled }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? "var(--gold)" : "var(--gold-empty)"}
      stroke={filled ? "var(--gold)" : "var(--gold-empty)"}
      strokeWidth="1"
      style={{ width: 16, height: 16 }}
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>
  );
}

export default function BookCard({ book, onAddReview }) {
  const [showReviews, setShowReviews] = useState(false);
  const fullStars = Math.floor(book.rating);
  const hasHalf = book.rating - fullStars >= 0.3;

  return (
    <article className="book-card">
      <img src={book.cover} alt={book.title} className="book-cover" />
      
      <div className="book-info">
        <h2 className="book-title">{book.title}</h2>
        <p className="book-author">by <strong>{book.author}</strong></p>

        <div className="rating">
          <div className="stars">
            {[1, 2, 3, 4, 5].map(star => (
              <Star key={star} filled={star <= fullStars || (star === fullStars + 1 && hasHalf)} />
            ))}
          </div>
          <span className="rating-value">{book.rating}</span>
          <span className="rating-count">({book.reviews.length} відгуків)</span>
        </div>

        <p className="description">{book.description}</p>

        <div className="tags">
          <span className="tag">{book.genre}</span>
          <span className="tag">{book.year}</span>
          <span className="tag">{book.pages} ст.</span>
        </div>

        <button 
          className="reviews-btn"
          onClick={() => setShowReviews(!showReviews)}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{width:16,height:16}}>
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
          Відгуки ({book.reviews.length})
        </button>

        {showReviews && (
          <ReviewSection reviews={book.reviews} bookId={book.id} onAddReview={onAddReview} />
        )}
      </div>
    </article>
  );
}