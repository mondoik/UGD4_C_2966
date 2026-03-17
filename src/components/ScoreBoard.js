import React from 'react';
import { FaClock, FaMousePointer, FaCheck, FaSyncAlt, FaRedo } from 'react-icons/fa';

// Komponen untuk menampilkan skor permainan dan tombol reset
// props:
// - moves        : jumlah percobaan
// - matchedCount : pasangan yang sudah ditemukan
// - totalPairs   : total pasangan
// - timer        : waktu dalam detik
// - formatTime   : fungsi format MM:SS
// - onReset      : fungsi reset
function ScoreBoard({ moves, matchedCount, totalPairs, timer, formatTime, onReset }) {
  const isGameComplete = matchedCount === totalPairs;

  return (
    <div className="text-center mb-5">

      {/* Statistik: Timer | Percobaan | Ditemukan */}
      <div className="flex justify-center gap-4 mb-4">

        {/* Timer — di samping percobaan sesuai ketentuan */}
        <div className="stat-card">
          <p className="stat-label">
            <FaClock className="stat-icon" /> Waktu
          </p>
          <p className="stat-value">{formatTime(timer)}</p>
        </div>

        <div className="stat-card">
          <p className="stat-label">
            <FaMousePointer className="stat-icon" /> Percobaan
          </p>
          <p className="stat-value">{moves}</p>
        </div>

        <div className="stat-card">
          <p className="stat-label">
            <FaCheck className="stat-icon" /> Ditemukan
          </p>
          <p className="stat-value">{matchedCount}/{totalPairs}</p>
        </div>

      </div>

      {/* Pesan selamat */}
      {isGameComplete && (
        <p className="win-message mb-3">
          🎉 Selamat! Selesai dalam {formatTime(timer)} dengan {moves} percobaan!
        </p>
      )}

      {/* Tombol reset */}
      <button onClick={onReset} className="reset-btn">
        {isGameComplete ? <FaRedo /> : <FaSyncAlt />}
        {isGameComplete ? 'Main Lagi' : 'Acak Ulang'}
      </button>

    </div>
  );
}

export default ScoreBoard;