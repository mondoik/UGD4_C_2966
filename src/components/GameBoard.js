import React from 'react';
import Card from './Card';

// Komponen untuk menampilkan grid kartu memori
// props:
// - cards       : array kartu
// - flippedCards: array id kartu yang sedang terbuka
// - matchedCards: array id kartu yang sudah cocok
// - onFlip      : fungsi membalik kartu
// - cols        : jumlah kolom grid (dari difficulty)
function GameBoard({ cards, flippedCards, matchedCards, onFlip, cols = 4 }) {

  // Tentukan class grid berdasarkan jumlah kolom
  const gridClass = cols === 4
    ? 'grid grid-cols-4 gap-4 justify-items-center'
    : 'grid grid-cols-4 gap-4 justify-items-center';

  return (
    <div className={gridClass}>
      {cards.map(card => (
        <Card
          key={card.id}
          card={card}
          isFlipped={flippedCards.includes(card.id)}
          isMatched={matchedCards.includes(card.id)}
          onFlip={onFlip}
        />
      ))}
    </div>
  );
}

export default GameBoard;