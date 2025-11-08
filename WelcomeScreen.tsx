import { useEffect, useState } from 'react';
import { OxyLifeLogo } from './OxyLifeLogo';
import { motion } from 'motion/react';

interface WelcomeScreenProps {
  username: string;
  onComplete: () => void;
}

export function WelcomeScreen({ username, onComplete }: WelcomeScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 300);
          return 100;
        }
        return prev + 2;
      });
    }, 20);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-gradient-to-br from-green-500 via-emerald-600 to-teal-600 flex items-center justify-center z-50"
    >
      <div className="text-center space-y-8">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, type: 'spring' }}
          className="flex justify-center"
        >
          <div className="bg-white/20 backdrop-blur-lg p-8 rounded-full shadow-2xl">
            <OxyLifeLogo size={100} />
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="space-y-2"
        >
          <h1 className="text-4xl text-white">Welcome to OxyLife!</h1>
          {!username.startsWith('google_') && (
            <p className="text-xl text-white/90">Hi, {username}</p>
          )}
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="w-64 mx-auto"
        >
          <div className="h-2 bg-white/30 rounded-full overflow-hidden">
            <div 
              className="h-full bg-white rounded-full transition-all duration-200"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-white/80 text-sm mt-2">Loading your plant data...</p>
        </motion.div>
      </div>
    </motion.div>
  );
}
