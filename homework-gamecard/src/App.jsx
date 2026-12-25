import { useState } from 'react';
import GameCard from './components/GameCard';

const games = [
  { id: 1, name: 'Minecraft', emoji: '🧱', rating: '9.8 / 10' },
  { id: 2, name: 'Counter-Strike 2', emoji: '🎯', rating: '9.5 / 10' },
  { id: 3, name: 'EA Sports FC 25', emoji: '⚽', rating: '9.2 / 10' },
];

export default function App() {
  const [totalLikes, setTotalLikes] = useState(0);

  return (
    <main className="page">
      <h1 className="heading">Sevimli o‘yinlarim</h1>
      <p className="subtitle">Jami layklar: {totalLikes} like</p>
      <section className="cards-grid">
        {games.map((game) => (
          <GameCard
            key={game.id}
            name={game.name}
            emoji={game.emoji}
            rating={game.rating}
            totalLikes={totalLikes}
            onLike={() => setTotalLikes((prev) => prev + 1)}
          />
        ))}
      </section>
    </main>
  );
}
