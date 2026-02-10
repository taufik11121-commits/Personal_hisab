
import React, { useState, useEffect } from 'react';
import { Lock, ShieldCheck, Delete } from 'lucide-react';

interface SecurityOverlayProps {
  onAuthenticated: () => void;
}

const SecurityOverlay: React.FC<SecurityOverlayProps> = ({ onAuthenticated }) => {
  const [pin, setPin] = useState('');
  const [storedPin, setStoredPin] = useState<string | null>(null);
  const [isSettingUp, setIsSettingUp] = useState(false);
  const [setupStep, setSetupStep] = useState(1);
  const [tempPin, setTempPin] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const savedPin = localStorage.getItem('bh_security_pin');
    if (!savedPin) {
      setIsSettingUp(true);
    } else {
      setStoredPin(savedPin);
    }
  }, []);

  const handleKeyClick = (key: string) => {
    setError('');
    if (pin.length < 4) {
      const newPin = pin + key;
      setPin(newPin);
      
      if (newPin.length === 4) {
        setTimeout(() => {
          if (isSettingUp) {
            if (setupStep === 1) {
              setTempPin(newPin);
              setPin('');
              setSetupStep(2);
            } else {
              if (newPin === tempPin) {
                localStorage.setItem('bh_security_pin', newPin);
                onAuthenticated();
              } else {
                setError('পিন মেলেনি! আবার চেষ্টা করুন।');
                setPin('');
                setSetupStep(1);
              }
            }
          } else {
            if (newPin === storedPin) {
              onAuthenticated();
            } else {
              setError('ভুল পিন! আবার চেষ্টা করুন।');
              setPin('');
            }
          }
        }, 200);
      }
    }
  };

  const handleDelete = () => {
    setPin(pin.slice(0, -1));
  };

  return (
    <div className="fixed inset-0 z-[100] bg-emerald-600 flex flex-col items-center justify-center text-white px-6">
      <div className="mb-10 text-center">
        <div className="w-24 h-24 bg-white/20 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl border border-white/20">
          <Lock size={48} className="text-white drop-shadow-md" />
        </div>
        <h1 className="text-3xl font-bold mb-2">ব্যক্তিগত হিসাব</h1>
        <p className="text-white/80 font-medium">
          {isSettingUp 
            ? (setupStep === 1 ? 'নতুন ৪-সংখ্যার সিকিউরিটি পিন সেট করুন' : 'পিনটি পুনরায় দিয়ে নিশ্চিত করুন')
            : 'আপনার ব্যক্তিগত পিন কোডটি দিন'}
        </p>
      </div>

      <div className="flex gap-6 mb-12">
        {[0, 1, 2, 3].map((i) => (
          <div 
            key={i} 
            className={`w-5 h-5 rounded-full border-2 border-white transition-all duration-300 ${pin.length > i ? 'bg-white scale-125' : 'bg-transparent'}`} 
          />
        ))}
      </div>

      {error && <p className="text-rose-200 font-bold mb-8 bg-rose-900/20 px-4 py-2 rounded-full">{error}</p>}

      <div className="grid grid-cols-3 gap-x-8 gap-y-6 max-w-xs w-full">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((num) => (
          <button
            key={num}
            onClick={() => handleKeyClick(num)}
            className="w-16 h-16 rounded-full bg-white/10 hover:bg-white/20 text-2xl font-bold flex items-center justify-center transition-all active:scale-90 border border-white/10 shadow-sm"
          >
            {num}
          </button>
        ))}
        <div />
        <button
          onClick={() => handleKeyClick('0')}
          className="w-16 h-16 rounded-full bg-white/10 hover:bg-white/20 text-2xl font-bold flex items-center justify-center transition-all active:scale-90 border border-white/10 shadow-sm"
        >
          0
        </button>
        <button
          onClick={handleDelete}
          className="w-16 h-16 rounded-full flex items-center justify-center text-white/50 hover:text-white transition-all active:scale-90"
        >
          <Delete size={32} />
        </button>
      </div>

      <div className="mt-auto pb-8 flex items-center gap-2 text-white/70 text-sm font-medium">
        <ShieldCheck size={18} className="text-emerald-200" />
        আপনার সব ডেটা অফলাইনে সুরক্ষিত আছে
      </div>
    </div>
  );
};

export default SecurityOverlay;
