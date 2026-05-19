import { useState } from "react";

function Star({ filled, size = 14 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? "var(--gold)" : "var(--gold-empty)"}
      stroke={filled ? "var(--gold)" : "var(--gold-empty)"}
      strokeWidth="1"
      style={{ width: size, height: size }}
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>
  );
}

export default function ReviewSection({ reviews, bookId, onAddReview }) {
  const [userName, setUserName] = useState("");
  const [text, setText] = useState("");
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() && rating > 0 && userName.trim()) {
      const newReview = {
        id: Date.now(),
        user: userName.trim(),
        text: text.trim(),
        rating,
        date: new Date().toLocaleDateString("uk-UA")
      };

      if (onAddReview) {
        onAddReview(bookId, newReview);
      }
      
      setUserName("");
      setText("");
      setRating(0);
      setHoverRating(0);
      setSuccess(true);
      
      setTimeout(() => setSuccess(false), 3000);
    } else if (!userName.trim()) {
      alert("Будь ласка, введіть ваше ім'я");
    } else if (!text.trim()) {
      alert("Будь ласка, введіть текст відгуку");
    } else if (rating === 0) {
      alert("Будь ласка, оберіть оцінку");
    }
  };

  return (
    <div className="reviews-section">
      <h4>Відгуки читачів</h4>

      {success && (
        <p style={{ color: "var(--green)", marginBottom: "10px", fontWeight: 600 }}>
          Дякуємо за відгук! Рейтинг оновлено.
        </p>
      )}

      {reviews.length === 0 ? (
        <p style={{ color: "var(--text-light)", fontStyle: "italic", marginBottom: "12px" }}>
          Поки що немає відгуків. Будьте першим!
        </p>
      ) : (
        <div className="reviews-list">
          {reviews.map(review => (
            <div key={review.id} className="review">
              <div className="review-header">
                <div className="reviewer">
                  <div className="avatar">{review.user[0].toUpperCase()}</div>
                  <div>
                    <div className="reviewer-name">{review.user}</div>
                    <div className="review-stars">
                      {[1, 2, 3, 4, 5].map(s => (
                        <Star key={s} filled={s <= review.rating} size={14} />
                      ))}
                    </div>
                  </div>
                </div>
                <span className="review-date">{review.date}</span>
              </div>
              <p className="review-text">{review.text}</p>
            </div>
          ))}
        </div>
      )}

      <form onSubmit={handleSubmit} className="review-form">
        <h5>Написати відгук</h5>
        
        <div style={{ marginBottom: 12 }}>
          <label style={{ display: "block", marginBottom: 5, fontSize: 13, color: "var(--text-light)" }}>
            Ваше ім'я:
          </label>
          <input
            type="text"
            value={userName}
            onChange={e => setUserName(e.target.value)}
            placeholder="Введіть ваше ім'я"
            required
            style={{
              width: "100%",
              padding: 8,
              border: "1px solid var(--border)",
              borderRadius: 4,
              fontSize: 14
            }}
          />
        </div>

        <div className="form-rating" style={{ marginBottom: 12 }}>
          <span style={{ display: "block", marginBottom: 6, fontSize: 13, color: "var(--text-light)" }}>
            Ваша оцінка:
          </span>
          <div className="form-stars" style={{ display: "flex", gap: 4, alignItems: "center" }}>
            {[1, 2, 3, 4, 5].map(star => (
              <svg
                key={star}
                viewBox="0 0 24 24"
                fill={star <= (hoverRating || rating) ? "var(--gold)" : "var(--gold-empty)"}
                stroke={star <= (hoverRating || rating) ? "var(--gold)" : "var(--gold-empty)"}
                strokeWidth="1.5"
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                style={{ 
                  width: 32, 
                  height: 32, 
                  cursor: "pointer",
                  transition: "transform 0.15s"
                }}
              >
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
              </svg>
            ))}
            <span style={{ marginLeft: 8, color: "var(--text-light)", fontSize: 13 }}>
              {rating > 0 ? `${rating} з 5` : "Оберіть оцінку"}
            </span>
          </div>
        </div>

        <textarea
          placeholder="Поділіться своїми враженнями..."
          value={text}
          onChange={e => setText(e.target.value)}
          required
          style={{
            width: "100%",
            padding: 10,
            border: "1px solid var(--border)",
            borderRadius: 4,
            fontFamily: "inherit",
            fontSize: 14,
            resize: "vertical",
            marginBottom: 10,
            minHeight: 80,
            background: "white"
          }}
        />
        
        <button 
          type="submit" 
          className="submit-btn"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "10px 24px",
            background: "var(--green)",
            color: "white",
            border: "none",
            borderRadius: 4,
            fontWeight: 700,
            cursor: "pointer",
            fontSize: 14
          }}
        >
          Опублікувати відгук
        </button>
      </form>
    </div>
  );
}