'use client'

import React, { useState, useEffect, useRef } from 'react';
import GameBoard from '../components/GameBoard';
import ScoreBoard from '../components/ScoreBoard';
import { FaBrain } from 'react-icons/fa';
import {
  FaAppleAlt, FaLemon, FaHeart, FaStar,
  FaBolt, FaLeaf, FaFire, FaGem,
} from 'react-icons/fa';

// Semua ikon yang tersedia (8 pasang untuk mode Hard)
const ALL_ICONS = [
  { icon: FaAppleAlt, color: "#c0392b" },
  { icon: FaLemon,    color: "#d4a017" },
  { icon: FaHeart,    color: "#c0666e" },
  { icon: FaStar,     color: "#c87941" },
  { icon: FaBolt,     color: "#7a6c3e" },
  { icon: FaLeaf,     color: "#5a7a5e" },
  { icon: FaFire,     color: "#b85c38" },
  { icon: FaGem,      color: "#6b6b9a" },
];

// Konfigurasi level kesulitan
const DIFFICULTY_CONFIG = {
  easy:   { label: 'Easy',   pairs: 4, cols: 4 },
  medium: { label: 'Medium', pairs: 6, cols: 4 },
  hard:   { label: 'Hard',   pairs: 8, cols: 4 },
};

// Fisher-Yates shuffle
const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

// Membuat kartu berdasarkan jumlah pasangan
const createCards = (numPairs) => {
  const selected = ALL_ICONS.slice(0, numPairs);
  const paired = selected.flatMap((item, index) => [
    { id: index * 2,     icon: item.icon, color: item.color, pairId: index },
    { id: index * 2 + 1, icon: item.icon, color: item.color, pairId: index },
  ]);
  return shuffleArray(paired);
};

// Format detik menjadi MM:SS
const formatTime = (seconds) => {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
};

export default function Home() {
  const [difficulty, setDifficulty]   = useState('easy');
  const [cards, setCards]             = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [moves, setMoves]             = useState(0);
  const [timer, setTimer]             = useState(0);
  const [isRunning, setIsRunning]     = useState(false);
  const intervalRef                   = useRef(null);

  // Inisialisasi kartu saat difficulty berubah
  useEffect(() => {
    const { pairs } = DIFFICULTY_CONFIG[difficulty];
    setCards(createCards(pairs));
    setFlippedCards([]);
    setMatchedCards([]);
    setMoves(0);
    setTimer(0);
    setIsRunning(false);
  }, [difficulty]);

  // Timer: mulai saat kartu pertama dibalik, berhenti saat game selesai
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTimer(prev => prev + 1);
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  // Cek kecocokan setiap kali 2 kartu terbuka
  useEffect(() => {
    if (flippedCards.length === 2) {
      const [firstId, secondId] = flippedCards;
      const firstCard  = cards.find(c => c.id === firstId);
      const secondCard = cards.find(c => c.id === secondId);

      setMoves(prev => prev + 1);

      if (firstCard.pairId === secondCard.pairId) {
        const newMatched = [...matchedCards, firstId, secondId];
        setMatchedCards(newMatched);
        setFlippedCards([]);

        // Berhenti jika semua pasangan ditemukan
        const { pairs } = DIFFICULTY_CONFIG[difficulty];
        if (newMatched.length === pairs * 2) {
          setIsRunning(false);
        }
      } else {
        const t = setTimeout(() => setFlippedCards([]), 800);
        return () => clearTimeout(t);
      }
    }
  }, [flippedCards, cards]);

  const handleCardFlip = (id) => {
    if (!isRunning && matchedCards.length < DIFFICULTY_CONFIG[difficulty].pairs * 2) {
      setIsRunning(true);
    }
    if (flippedCards.length < 2 && !flippedCards.includes(id)) {
      setFlippedCards(prev => [...prev, id]);
    }
  };

  const resetGame = () => {
    const { pairs } = DIFFICULTY_CONFIG[difficulty];
    setCards(createCards(pairs));
    setFlippedCards([]);
    setMatchedCards([]);
    setMoves(0);
    setTimer(0);
    setIsRunning(false);
  };

  const { pairs, cols } = DIFFICULTY_CONFIG[difficulty];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 game-bg">

      {/* Judul */}
      <h1 className="font-bold mb-5 title-text title-float flex items-center gap-4">
        <FaBrain className="brain-icon" />
        Memory Card
      </h1>

      {/* Difficulty Selector */}
      <div className="flex gap-3 mb-5">
        {Object.entries(DIFFICULTY_CONFIG).map(([key, val]) => (
          <button
            key={key}
            onClick={() => setDifficulty(key)}
            className={`diff-btn ${difficulty === key ? 'diff-btn-active' : ''}`}
          >
            {key === 'easy'   && '🍃 '}
            {key === 'medium' && '🔥 '}
            {key === 'hard'   && '💎 '}
            {val.label} ({val.pairs})
          </button>
        ))}
      </div>

      {/* ScoreBoard: timer + percobaan + ditemukan + reset */}
      <ScoreBoard
        moves={moves}
        matchedCount={matchedCards.length / 2}
        totalPairs={pairs}
        timer={timer}
        formatTime={formatTime}
        onReset={resetGame}
      />

      {/* Game Board */}
      <div className="board-container p-6 rounded-2xl">
        <GameBoard
          cards={cards}
          flippedCards={flippedCards}
          matchedCards={matchedCards}
          onFlip={handleCardFlip}
          cols={cols}
        />
      </div>

    </div>
  );
}