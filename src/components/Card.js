import React from 'react';
import { FaQuestion } from 'react-icons/fa';

// Komponen untuk menampilkan satu kartu memori dengan animasi flip 3D
// props:
// - card     : objek kartu (id, icon, color, pairId)
// - isFlipped: apakah sedang terbuka
// - isMatched: apakah sudah berhasil dicocokkan
// - onFlip   : fungsi yang dipanggil saat diklik
function Card({ card, isFlipped, isMatched, onFlip }) {

  const handleClick = () => {
    if (!isFlipped && !isMatched) {
      onFlip(card.id);
    }
  };

  const isOpen = isFlipped || isMatched;
  const IconComponent = card.icon;

  return (
    // Wrapper untuk perspektif 3D flip
    <div
      onClick={handleClick}
      className={`card-wrapper ${isMatched ? 'card-matched' : ''}`}
      style={{ cursor: isOpen ? 'default' : 'pointer' }}
    >
      {/* Inner yang akan dirotasi */}
      <div className={`card-inner ${isOpen ? 'card-flipped' : ''}`}>

        {/* Sisi belakang kartu (tertutup) */}
        <div className="card-face card-back">
          <FaQuestion className="card-back-icon" />
        </div>

        {/* Sisi depan kartu (terbuka) */}
        <div className={`card-face card-front ${isMatched ? 'card-front-matched' : ''}`}>
          <span className="card-icon-wrapper">
            <IconComponent style={{ color: card.color }} />
          </span>
        </div>

      </div>
    </div>
  );
}

export default Card;