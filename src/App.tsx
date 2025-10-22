import { useState, useEffect } from 'react';
import './App.css';

import a from "./imgs/a.png";
import b from "./imgs/b.gif";
import c from "./imgs/c.jpg";
import d from "./imgs/d.jpg";
import e from "./imgs/e.jpg";
import f from "./imgs/f.webp";

interface Card {
  id: number,
  value: string,
  isFlipped: boolean
}

const initialCards: Card[] = [
  { id: 1, value: a, isFlipped: false },
  { id: 2, value: b, isFlipped: false },
  { id: 3, value: c, isFlipped: false },
  { id: 4, value: d, isFlipped: false },
  { id: 5, value: e, isFlipped: false },
  { id: 6, value: f, isFlipped: false },
  { id: 7, value: a, isFlipped: false },
  { id: 8, value: b, isFlipped: false },
  { id: 9, value: c, isFlipped: false },
  { id: 10, value: d, isFlipped: false },
  { id: 11, value: e, isFlipped: false },
  { id: 12, value: f, isFlipped: false }
]
function MemoGame() {
  const [cards, setCards] = useState<Card[]>([
  ]
  )

  const [flippedCards, setFlippedCards] = useState<number[]>([]);

  // Inizializzo le carte mischiate
  useEffect(() => {
    const shuffled = [...initialCards]
      .sort(() => Math.random() - 0.5)
      .map((card, index) => ({
        ...card,
        id: index
      }));
    setCards(shuffled);
  }, []);

  // Controllo se le due carte girate combaciano
  useEffect(() => {
    if (flippedCards.length === 2) {
      const [first, second] = flippedCards;
      if (cards[first].value === cards[second].value) {
        // Stessa immagine → le lascio girate
        setFlippedCards([]);
      } else {
        // Diverse → rigiro dopo 1 secondo
        setTimeout(() => {
          setCards((prev) =>
            prev.map((card, idx) =>
              idx === first || idx === second
                ? { ...card, isFlipped: false }
                : card
            )
          );
          setFlippedCards([]);
        }, 1000);
      }
    }
  }, [flippedCards, cards]);

  //useEffect per la vittoria
  const [isGameWon, setIsGameWon] = useState(false);

  useEffect(() => {
    if (cards.length > 0 && cards.every((card) => card.isFlipped)) {
      setIsGameWon(true);
      // Dopo 2 secondi resetta tutto
      setTimeout(() => {
        setCards((prev) =>
          prev.map((card) => ({ ...card, isFlipped: false }))
        );
        setFlippedCards([]);
        setIsGameWon(false);
      }, 2000);
    }
  }, [cards]);

  // Funzione per girare una carta
  const flipCard = (index: number) => {
    if (flippedCards.length < 2 && !cards[index].isFlipped) {
      setCards((prev) =>
        prev.map((card, idx) =>
          idx === index ? { ...card, isFlipped: true } : card
        )
      );
      setFlippedCards((prev) => [...prev, index]);
    }
  };

  return (
    <div className="grid">
      {cards.map((card, index) => (
        <div
          key={card.id}
          className={`card ${card.isFlipped ? 'flipped' : ''}`}
          onClick={() => flipCard(index)}
          style={isGameWon ? { color: '#F7467C' } : {}}
        >
          {isGameWon
            ? index === 0
              ? "Y"
              : index === 1
                ? "O"
                : index === 2
                  ? "U"
                  : index === cards.length - 3
                    ? "W"
                    : index === cards.length - 2
                      ? "O"
                      : index === cards.length - 1
                        ? "N"
                        : ""
            : card.isFlipped
              ? <img src={card.value} alt="" className='img' />
              : "❓"}
        </div>
      ))}
    </div>
  );
}



export default MemoGame;




