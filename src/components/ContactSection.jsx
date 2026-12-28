import { useState } from "react";
import ContactForm from "./ContactForm";

const SOLVED_BOARD = [1, 2, 3, 4, 5, 6, 7, 8, 0];

function getAdjacentIndices(emptyIndex) {
  const row = Math.floor(emptyIndex / 3);
  const col = emptyIndex % 3;
  const neighbors = [];
  if (row > 0) neighbors.push(emptyIndex - 3);
  if (row < 2) neighbors.push(emptyIndex + 3);
  if (col > 0) neighbors.push(emptyIndex - 1);
  if (col < 2) neighbors.push(emptyIndex + 1);
  return neighbors;
}

function createSolvableBoard() {
  const board = [...SOLVED_BOARD];
  let emptyIndex = 8;
  let previousEmpty = -1;

  // Perform valid sliding moves from the solved state so the puzzle is always solvable
  for (let step = 0; step < 48; step += 1) {
    const candidates = getAdjacentIndices(emptyIndex).filter(
      (idx) => idx !== previousEmpty
    );
    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    board[emptyIndex] = board[chosen];
    board[chosen] = 0;
    previousEmpty = emptyIndex;
    emptyIndex = chosen;
  }

  return board;
}

function isBoardSolved(board) {
  return SOLVED_BOARD.every((value, idx) => board[idx] === value);
}

function EngineeringPuzzle() {
  const [board, setBoard] = useState(() => createSolvableBoard());
  const [moves, setMoves] = useState(0);

  const solved = isBoardSolved(board);

  const handleTileClick = (index) => {
    if (solved) return;
    const emptyIndex = board.indexOf(0);
    const validMoves = getAdjacentIndices(emptyIndex);
    if (!validMoves.includes(index)) return;

    const next = [...board];
    next[emptyIndex] = next[index];
    next[index] = 0;
    setBoard(next);
    setMoves((prev) => prev + 1);
  };

  const handleReset = () => {
    setBoard(createSolvableBoard());
    setMoves(0);
  };

  return (
    <div className="puzzle-card">
      <div className="puzzle-header">
        <div>
          <span className="puzzle-eyebrow">INTERACTIVE MINI-GAME</span>
          <h3>Align the Matrix</h3>
        </div>
        <div className="puzzle-stats">
          <span>MOVES: {moves}</span>
          <button
            type="button"
            className="puzzle-shuffle-btn"
            onClick={handleReset}
          >
            Shuffle
          </button>
        </div>
      </div>

      <p className="puzzle-instructions">
        Slide tiles adjacent to the empty slot to arrange 01 through 08 in
        order.
      </p>

      <div className="puzzle-grid" role="group" aria-label="3 by 3 sliding puzzle">
        {board.map((tile, index) => {
          if (tile === 0) {
            return <div key={`empty-${index}`} className="puzzle-slot-empty" />;
          }

          const emptyIndex = board.indexOf(0);
          const canSlide = getAdjacentIndices(emptyIndex).includes(index);
          const isInCorrectSpot = tile === index + 1;

          return (
            <button
              key={tile}
              type="button"
              className={`puzzle-tile ${canSlide ? "is-movable" : ""} ${
                isInCorrectSpot ? "is-aligned" : ""
              }`}
              onClick={() => handleTileClick(index)}
              disabled={!canSlide || solved}
              aria-label={`Tile ${tile}`}
            >
              {String(tile).padStart(2, "0")}
            </button>
          );
        })}
      </div>

      {solved && (
        <div className="puzzle-solved-banner" role="status">
          Solved in {moves} {moves === 1 ? "move" : "moves"} — clean logic!
        </div>
      )}
    </div>
  );
}

export default function ContactSection({ visible, sectionRef, onNavigate }) {
  const focusContactInput = () => {
    const nameInput = document.querySelector('.contact-form input[name="name"]');
    if (nameInput) {
      nameInput.focus({ preventScroll: false });
    }
  };

  return (
    <section
      className={`contact-section ${visible ? "is-visible" : ""}`}
      id="contact"
      ref={sectionRef}
    >
      <div className="section-container">
        <div className="section-header-row">
          <div className="editorial-label">
            <span className="label-index">05</span>
            <span className="label-rule" aria-hidden="true" />
            <span>LET&apos;S CONNECT</span>
          </div>
          <span className="editorial-meta">OPEN TO COLLABORATION</span>
        </div>

        <div className="contact-hero-block">
          <h2 className="contact-headline">
            Have an idea?
            <br />
            <i>Let&apos;s engineer it.</i>
          </h2>

          <p className="contact-invitation">
            Have an interesting idea or opportunity? I&apos;d love to connect
            and collaborate on thoughtful software, creative web experiences, or
            new challenges.
          </p>

          <div className="contact-cta-row">
            <button
              type="button"
              className="btn-contact-dark"
              onClick={focusContactInput}
            >
              <span>Contact Me</span>
              <span aria-hidden="true">↓</span>
            </button>

            <button
              type="button"
              className="btn-contact-outline"
              onClick={() => onNavigate("projects")}
            >
              <span>View Projects</span>
              <span aria-hidden="true">↗</span>
            </button>
          </div>
        </div>

        <div className="contact-layout-grid">
          <div className="contact-form-panel">
            <div className="panel-heading">
              <span className="panel-kicker">DIRECT MESSAGE</span>
              <h3>Send a note</h3>
            </div>

            <ContactForm />

            <div className="contact-social-links">
              <span className="social-label">FIND ME ON</span>
              <div className="social-links-row">
                <a
                  href="https://github.com/Keerthana857"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link-pill"
                >
                  GitHub ↗
                </a>
                <a
                  href="mailto:nkeerthana830@gmail.com"
                  className="social-link-pill"
                >
                  Email · nkeerthana830@gmail.com
                </a>
                <button
                  type="button"
                  className="social-link-pill is-muted"
                  onClick={focusContactInput}
                  title="Send a message to request LinkedIn"
                >
                  LinkedIn · Ask via message
                </button>
              </div>
            </div>
          </div>

          <div className="contact-puzzle-panel">
            <EngineeringPuzzle />
          </div>
        </div>
      </div>
    </section>
  );
}
