import React, { useState } from 'react';
import './Envelope.css';

export default function Envelope() {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenMail = () => {
    if (!isOpen) {
      setIsOpen(true);
    }
  };

  // Full Lavender & Gold Confetti Palette
  const confettiColors = ['#E6E6FA', '#D8BFD8', '#C8A2C8', '#9370DB', '#8A2BE2', '#FFFFFF', '#FFD700'];

  // Defining relevant birthday emojis
  const birthdayEmojis = ['🎈', '🎂', '🎁', '🎊', '🍰', '🥳', '🎉'];

  return (
    <div className="page-wrapper" onClick={handleOpenMail}>
      
      {/* === Magically Twinkling Birthday Emojis (NOW BIGGER!) === */}
      <div className="bg-animation">
        {[...Array(20)].map((_, index) => {
          const emoji = birthdayEmojis[index % birthdayEmojis.length];
          return (
            <div
              key={`emoji-${index}`}
              className="bg-emoji"
              style={{
                left: `${Math.random() * 100}vw`, 
                animationDelay: `${Math.random() * 10}s`, 
                // Changed from * 15 + 15 to * 30 + 40 for much bigger emojis!
                fontSize: `${Math.random() * 30 + 40}px`, 
              }}
            >
              {emoji}
            </div>
          );
        })}
      </div>

      {/* === PURE COLOR PAPER BLAST === */}
      {isOpen && (
        <div className="center-blast-wrapper">
          {Array.from({ length: 120 }).map((_, i) => {
            const angle = Math.random() * Math.PI * 2;
            const distance = Math.random() * 60 + 20; 
            const tx = Math.cos(angle) * distance;
            const ty = Math.sin(angle) * distance;

            return (
              <div 
                key={`confetti-${i}`} 
                className="blast-particle" 
                style={{
                  backgroundColor: confettiColors[Math.floor(Math.random() * confettiColors.length)],
                  '--tx': `${tx}vw`,
                  '--ty': `${ty}vh`,
                  '--rot': `${Math.random() * 720}deg`,
                  animationDuration: `${Math.random() * 1 + 1}s`
                }}
              ></div>
            );
          })}
        </div>
      )}

      <div className={`container ${isOpen ? 'open' : ''}`}>
        
        <div className="envelope">
          <div className="flap"></div>
          
          <div className="letter">
            <div className="letter-content">
              <h1>Happy Birthday to Abi🎂✨</h1>
              
              <p>Today is a very special day because it's the day someone truly amazing came into this world. I don't know if I say this often enough, but I'm really grateful to have you in my life. You are not just a friend to me—you are someone who brings happiness, comfort, and positivity wherever you go.</p>

              <p>Thank you for all the moments we've shared together: the endless conversations, the laughter, the silly jokes, and even the difficult times when we supported each other. Every memory with you is precious, and I cherish them more than words can express.</p>

              <p>You have a beautiful heart, a kind soul, and a smile that can brighten anyone's day. Your strength, kindness, and determination inspire the people around you, including me. I hope you never forget how special and valuable you are.</p>

              <p>On your birthday, I want to wish you all the happiness in the world. May you achieve every goal you set for yourself, may your dreams turn into reality, and may you always find reasons to smile. I hope this new chapter of your life is filled with exciting opportunities, unforgettable memories, and people who love and appreciate you just the way you are.</p>

              <p>No matter where life takes us or how busy things get, I hope our friendship remains as strong as ever. I will always be cheering for you, celebrating your achievements, and wishing the very best for you.</p>

              <p>Thank you for being such an important part of my life. Thank you for your kindness, your support, and for simply being you. You deserve all the love, joy, and success that life has to offer.</p>

              <p>So today, celebrate yourself. Laugh a little louder, smile a little brighter, and make beautiful memories because this day belongs to you.</p>

              <p>Happy Birthday once again, Abi✨</p>

              <p>May this year bring you endless happiness, peace, good health, success, and countless moments that make your heart smile. Always stay the wonderful person you are.</p>

              <p>Enjoy your day to the fullest!</p>

              <div className="treat-section">
                <h2>Now... WHERE IS MY TREAT?!</h2>
                <img src="/treat.jpeg" alt="Begging for treat" className="treat-img" />
              </div>
            </div>
          </div>
          
          <div className="envelope-front left-fold"></div>
          <div className="envelope-front right-fold"></div>
          <div className="envelope-front bottom-fold"></div>
        </div>

        {!isOpen && (
          <p className="click-instruction">Tap the screen to open!</p>
        )}
        
      </div>
    </div>
  );
}