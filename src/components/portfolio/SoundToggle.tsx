import { motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { useSound } from "@/contexts/SoundContext";

const SoundToggle = () => {
  const { isMuted, toggleMute } = useSound();

  return (
    <motion.button
      className="fixed bottom-6 right-6 z-50 w-10 h-10 rounded-full flex items-center justify-center border border-gold/20 bg-background/60 backdrop-blur-md text-gold/60 hover:text-gold hover:border-gold/40 transition-all duration-300 cursor-pointer"
      style={{ boxShadow: "0 0 15px hsl(var(--gold) / 0.05)" }}
      onClick={toggleMute}
      whileTap={{ scale: 0.9 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.6 }}
      aria-label={isMuted ? "Unmute sounds" : "Mute sounds"}
    >
      <motion.div
        key={isMuted ? "muted" : "unmuted"}
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.5, opacity: 0 }}
        transition={{ duration: 0.2 }}
      >
        {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
      </motion.div>
    </motion.button>
  );
};

export default SoundToggle;
