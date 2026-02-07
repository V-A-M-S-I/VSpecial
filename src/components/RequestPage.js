import React, { useState } from 'react'
import './style.css'

import bearInitial from './bearish-bearish-af.gif'
import bearHappy from './thank-you-thanks.webp'

import khersi from './khersi.webp'
import loveBear from './love-bear.webp'
import mimibubu from './mimibubu.webp'
import tooji from './tooji-bubududu.webp'
import donot from './dont-go-dont-leave.webp'
import peach from './peach-cat-sad-peach-cry.webp'
import ngoclan from './ngoclan.webp'

export default function RequestPage() {
  const [accepted, setAccepted] = useState(false)
  const [noStyle, setNoStyle] = useState({})
  const [currentBear, setCurrentBear] = useState(bearInitial)
  const [bearIndex, setBearIndex] = useState(0)

  const bearList = [khersi, loveBear, mimibubu, tooji,donot,peach,ngoclan]

  const moveNoButton = () => {
    // move button
    const x = Math.random() * 400 - 100
    const y = Math.random() * 300 - 75
    setNoStyle({ transform: `translate(${x}px, ${y}px)` })

    // change bear gif repeatedly
    setCurrentBear(bearList[bearIndex])
    setBearIndex((prev) => (prev + 1) % bearList.length)
  }

  return (
    <div className="request-page">
      <div className="request-box">

        {!accepted ? (
          <>
            <h1>Bujiiiii Will U Be My Valentine ❤️</h1>

            <img
              src={currentBear}
              alt="Cute Bear"
              className="love-gif"
            />

            <div className="btn-group">
              <button
                className="yes-btn"
                onClick={() => setAccepted(true)}
              >
                YES 🤍
              </button>

              <button
                className="no-btn"
                style={noStyle}
                onMouseEnter={moveNoButton}
              >
                NO 💔
              </button>
            </div>
          </>
        ) : (
          <div className="success-msg">
            <img
              src={bearHappy}
              alt="Happy Bear"
              className="love-gif"
            />

            <h1>Best Decision You’ve Ever Made 💕</h1>

            <p>
              You just turned a simple moment into something beautiful.
              This Valentine’s Day is officially special now ❤️✨
            </p>
            <p className="mini-text">
              I knew it, Bujiii — you were always going to say yes 😌🐻✨💖

            </p>
          </div>
        )}

      </div>
    </div>
  )
}
