import { useEffect, useMemo, useRef, useState } from 'react';
import Envelope from './components/Envelope';
import Typewriter from './components/Typewriter';
import LiquidReveal from './components/LiquidReveal';
import Confetti from './components/Confetti';

const copy = {
  title: 'Happy Birthday, Zee',
  subtitle: "It's a simple web for your birthday.",
  intro: 'Please click it and see...',
  messageLines: [
    'Untuk Zee....',
    'Semoga hari ini hari yang happy buat kamu yaa, maaf aku ga nemenin di hari ultah mu...',
    'Wish u all the best iaa.',
    'Dan semoga kamu selalu sehat dan jadi mandor yang kuat di umur ke 21 ini.',
  ],
  endingTitle: 'Selamat ulang tahun, Zee ✨',
  endingText: 'Happy terus iaa...',
};

const STEPS = {
  HOME: 0,
  ENVELOPE: 1,
  LETTER: 2,
  MEMORY: 3,
  ENDING: 4,
};

export default function App() {
  const [step, setStep] = useState(STEPS.HOME);
  const [showConfetti, setShowConfetti] = useState(false);
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const letterDoneRef = useRef(false);

  useEffect(() => {
    if (step === STEPS.MEMORY) {
      setShowConfetti(true);
      const timer = setTimeout(() => setShowConfetti(false), 7000);
      return () => clearTimeout(timer);
    }
  }, [step]);

  const subtitle = useMemo(() => copy.subtitle, []);

  const restart = () => {
    setEnvelopeOpen(false);
    letterDoneRef.current = false;
    setShowConfetti(false);
    setStep(STEPS.HOME);
  };

  const handleOpenEnvelope = () => {
    setEnvelopeOpen(true);
    setTimeout(() => setStep(STEPS.LETTER), 900);
  };

  return (
    <div className="app">
      {showConfetti && <Confetti />}

      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="ambient ambient-three" />

      <main className="phone-frame">
        <section className="topbar">
          <div className="tiny-pill">Zee's birthday</div>
          <div className="tiny-pill tiny-pill-soft">for Zee</div>
        </section>

        <div className="content">
          {step === STEPS.HOME && (
            <div className="screen hero-screen">
              <div className="hero-badge">🎂</div>
              <h1>{copy.title}</h1>
              <p className="hero-subtitle">{subtitle}</p>
              <p className="hero-copy">{copy.intro}</p>
              <button className="primary-btn" onClick={() => setStep(STEPS.ENVELOPE)}>
                Open surprise
              </button>
            </div>
          )}

          {step === STEPS.ENVELOPE && (
            <div className="screen">
              <Envelope open={envelopeOpen} onClick={handleOpenEnvelope} />
              <p className="hint">Tap amplopnya iaaa</p>
            </div>
          )}

          {step === STEPS.LETTER && (
            <div className="screen letter-screen">
              <div className="letter-card">
                <div className="letter-stamp">💌</div>
                <Typewriter
                  lines={copy.messageLines}
                  onDone={() => {
                    if (!letterDoneRef.current) {
                      letterDoneRef.current = true;
                      setTimeout(() => setStep(STEPS.MEMORY), 900);
                    }
                  }}
                />
              </div>
            </div>
          )}

          {step === STEPS.MEMORY && (
            <div className="screen memory-screen">
              <div className="section-title">
                <span className="section-kicker">memories</span>
                <h2>Liat ni...</h2>
                <p>Udah 21 tahun aja, dulu perasaan masi seukuran sachet...</p>
              </div>

              <LiquidReveal
                baseSrc="/assets/zee-childhood.jpg"
                revealSrc="/assets/zee-couple.jpg"
                onComplete={() => setTimeout(() => setStep(STEPS.ENDING), 1000)}
              />
            </div>
          )}

          {step === STEPS.ENDING && (
            <div className="screen ending-screen">
              <div className="cake">🎉</div>
              <h2>{copy.endingTitle}</h2>
              <p className="ending-text">{copy.endingText}</p>

              <div className="wish-card">
                <div className="wish-title">Wish</div>
                <div className="wish-body">
                  Semoga tahun ini penuh hal yang bikin kamu happy iaa....
                </div>
              </div>

              <button className="primary-btn" onClick={restart}>
                Replay
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
