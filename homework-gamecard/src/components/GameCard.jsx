import { useEffect, useState } from 'react';

export default function GameCard({ name, emoji, rating, totalLikes, onLike }) {
  const [likes, setLikes] = useState(0);
  const [favorite, setFavorite] = useState(false);

  // Kartochka birinchi marta chiqqanda konsolga yozadi
  useEffect(() => {
    console.log('Kartochka chiqdi');
  }, []);

  // Layklar soni o'zgarganda brauzer tab sarlavhasini yangilaydi
  useEffect(() => {
    document.title = `${totalLikes} like`;
  }, [totalLikes]);

  const handleLike = () => {
    setLikes((prev) => prev + 1);
    onLike();
  };

  return (
    <article className={`game-card ${favorite ? 'is-favorite' : ''}`}>
      <div className="game-emoji" aria-hidden="true">{emoji}</div>
      <h2 className="game-title">{name}</h2>
      <p className="game-rating">Reyting: {rating}</p>

      <div className="game-actions">
        <button type="button" className="btn-like" onClick={handleLike}>
          👍 {likes}
        </button>
        <button
          type="button"
          className={`btn-fav ${favorite ? 'active' : ''}`}
          onClick={() => setFavorite((prev) => !prev)}
        >
          {favorite ? '⭐ Sevimli (Yoqilgan)' : '⭐ Sevimli'}
        </button>
      </div>
    </article>
  );
}
