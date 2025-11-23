import React, { useState, useRef, useCallback, useEffect } from 'react';
import BackgroundHearts from './components/BackgroundHearts';
import Balloon from './components/Balloon';
import Confetti from './components/Confetti';
import PartyPopper from './components/PartyPopper';

const App: React.FC = () => {
  const [step, setStep] = useState(0);
  const [noButtonStyle, setNoButtonStyle] = useState<React.CSSProperties>({});
  const [showBanner, setShowBanner] = useState(false);
  const [showBalloons, setShowBalloons] = useState(false);
  const [showCake, setShowCake] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showPopper, setShowPopper] = useState(false);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const isDarkBg = step === 3;
  const isLightBg = !isDarkBg;
  const isDecorationStep = step >= 5 && step <= 8;

  useEffect(() => {
    // Preload audio when the component mounts to reduce playback delay
    const audio = new Audio('/song.mp3');
    audio.loop = true;
    audio.preload = 'auto';
    audio.load();
    audioRef.current = audio;

    return () => {
      // Cleanup on unmount
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const handleNoHover = useCallback(() => {
    if (modalRef.current) {
      const modalRect = modalRef.current.getBoundingClientRect();
      const newTop = Math.random() * (modalRect.height - 50); // 50 is button height
      const newLeft = Math.random() * (modalRect.width - 100); // 100 is button width
      setNoButtonStyle({ 
        position: 'absolute',
        top: `${newTop}px`,
        left: `${newLeft}px`,
        transition: 'top 0.2s, left 0.2s'
      });
    }
  }, []);

  const playMusic = () => {
    if (audioRef.current) {
      audioRef.current.play().catch(error => console.log("Audio playback failed:", error));
    }
  };
  
  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <div className="w-11/12 md:w-1/2 max-w-lg bg-white p-8 rounded-2xl shadow-2xl text-center flex flex-col justify-center items-center">
            <h1 className="text-3xl sm:text-4xl font-bold text-pink-500 animate-pulse whitespace-nowrap">
              ✨ Pov: It's your special day! ✨
            </h1>
            <button
              onClick={() => setStep(1)}
              className="mt-8 px-8 py-3 bg-pink-500 text-white font-bold rounded-full shadow-lg hover:bg-pink-600 transition-transform transform hover:scale-105"
            >
              Next
            </button>
          </div>
        );
      case 1:
        return (
          <div ref={modalRef} className="relative w-11/12 md:w-1/2 max-w-lg h-64 bg-white p-8 rounded-2xl shadow-2xl text-center flex flex-col justify-center items-center">
            <p className="text-2xl font-semibold text-gray-700">Do you wanna see what I made??</p>
            <div className="mt-6 flex justify-center items-center w-full">
              <button
                onClick={() => setStep(2)}
                className="mx-4 px-10 py-3 bg-green-500 text-white font-bold rounded-full shadow-lg hover:bg-green-600 transition-transform transform hover:scale-105"
              >
                Yes!
              </button>
              <button
                style={noButtonStyle}
                onMouseEnter={handleNoHover}
                className="mx-4 px-10 py-3 bg-red-500 text-white font-bold rounded-full shadow-lg hover:bg-red-600"
              >
                No
              </button>
            </div>
          </div>
        );
      case 2:
      case 3:
      case 4:
      case 5:
      case 6:
      case 7:
      case 8:
        const buttonTexts: { [key: number]: string } = {
            2: "Have a look at it Madam Ji",
            3: "Lights on",
            4: "Let's Play music",
            5: "Let's Decorate",
            6: "Fly the balloons",
            7: "Let's cut the cake Madam Ji",
            8: "Well, I Have a Message for You Madam Ji",
        };

        const handleClick = () => {
            if (step === 4) playMusic();
            if (step === 5) {
                setShowBanner(true);
              setShowConfetti(true);
            }
            if (step === 6) setShowBalloons(true);
            if (step === 7) setShowCake(true);
            if (step === 8) setShowPopper(true);
            if (step < 9) {
              setStep(prev => prev + 1);
            }
        };
        
        return (
             <button
              onClick={handleClick}
              className="px-8 py-4 bg-pink-500 text-white text-xl font-bold rounded-full shadow-lg hover:bg-pink-600 transition-transform transform hover:scale-105"
            >
              {buttonTexts[step]}
            </button>
        );
      case 9:
        return (
            <div className="w-11/12 mt-16 md:w-1/2 max-w-lg bg-white p-8 rounded-2xl shadow-2xl text-center flex flex-col justify-center items-center">
                <h2 className="text-3xl font-bold text-pink-500 mb-4">Dear Madam Ji,</h2>
                <p className="text-gray-600">Happy Birthday Backend Engineer! A little bit older and a lot more fabulous!! May your logs stay clean and your builds always stay green. I hope your special day will be bright and beautiful just like You! ❤️ 🥳 ✨</p>
            </div>
        )
      default:
        return null;
    }
  };

  return (
    <div className={`relative min-h-screen w-full flex flex-col items-center transition-colors duration-1000 overflow-hidden ${isDarkBg ? 'bg-gray-900' : 'bg-pink-100'} ${isDecorationStep ? 'justify-start' : 'justify-center'}`}>
      {isLightBg && <BackgroundHearts />}
      
      {showBanner && (
        <div className="absolute top-18 md:top-32 text-4xl md:text-6xl font-bold text-center text-pink-500">
          {/* HAPPY BIRTHDAY! */}
          <img src='/image.png' />

        </div>
      )}

      {showCake && step < 9 && (
        <div className="absolute bottom-[25%] mb-10 z-10 w-48 h-48 md:w-64 md:h-64">
          <img src='/hbd.png'
            width={256}
        height={256}
 />
        </div>
      )}
      
      {showPopper && <PartyPopper />}
      {showConfetti && <Confetti />}

      <div className={`z-20 flex justify-center w-full ${isDecorationStep ? 'pt-8' : 'h-full items-center'}`}>
        {renderStep()}
      </div>

      {showBalloons && Array.from({ length: 15 }).map((_, i) => <Balloon key={i} />)}

    </div>
  );
};

export default App;