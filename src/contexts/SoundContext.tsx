import { createContext, useContext, useState, useCallback, useRef, ReactNode } from "react";

interface SoundContextType {
  isMuted: boolean;
  toggleMute: () => void;
  playHover: () => void;
  playClick: () => void;
  playWhoosh: () => void;
  playBassHit: () => void;
  playAmbient: () => void;
  stopAmbient: () => void;
}

const SoundContext = createContext<SoundContextType | null>(null);

export const useSound = () => {
  const ctx = useContext(SoundContext);
  if (!ctx) throw new Error("useSound must be used within SoundProvider");
  return ctx;
};

const getAudioContext = (() => {
  let ctx: AudioContext | null = null;
  return () => {
    if (!ctx) ctx = new AudioContext();
    return ctx;
  };
})();

export const SoundProvider = ({ children }: { children: ReactNode }) => {
  const [isMuted, setIsMuted] = useState(true);
  const isMutedRef = useRef(true);
  const ambientRef = useRef<{ osc: OscillatorNode; gain: GainNode } | null>(null);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      isMutedRef.current = !prev;
      if (!prev && ambientRef.current) {
        ambientRef.current.gain.gain.linearRampToValueAtTime(0, getAudioContext().currentTime + 0.3);
        ambientRef.current.osc.stop(getAudioContext().currentTime + 0.4);
        ambientRef.current = null;
      }
      return !prev;
    });
  }, []);

  const playHover = useCallback(() => {
    if (isMutedRef.current) return;
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(3200, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(2800, ctx.currentTime + 0.04);
    gain.gain.setValueAtTime(0.03, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.06);
  }, []);

  const playClick = useCallback(() => {
    if (isMutedRef.current) return;
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(1800, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.08);
    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.1);
  }, []);

  const playWhoosh = useCallback(() => {
    if (isMutedRef.current) return;
    const ctx = getAudioContext();
    const bufferSize = ctx.sampleRate * 0.8;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1);
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const bandpass = ctx.createBiquadFilter();
    bandpass.type = "bandpass";
    bandpass.frequency.setValueAtTime(200, ctx.currentTime);
    bandpass.frequency.exponentialRampToValueAtTime(2000, ctx.currentTime + 0.3);
    bandpass.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 0.7);
    bandpass.Q.value = 1.5;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.06, ctx.currentTime + 0.15);
    gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.7);
    noise.connect(bandpass).connect(gain).connect(ctx.destination);
    noise.start();
    noise.stop(ctx.currentTime + 0.8);
  }, []);

  const playBassHit = useCallback(() => {
    if (isMutedRef.current) return;
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(80, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(30, ctx.currentTime + 0.6);
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.8);
  }, []);

  const playAmbient = useCallback(() => {
    if (isMutedRef.current || ambientRef.current) return;
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = 55;
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.04, ctx.currentTime + 2);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    ambientRef.current = { osc, gain };
  }, []);

  const stopAmbient = useCallback(() => {
    if (!ambientRef.current) return;
    const ctx = getAudioContext();
    ambientRef.current.gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.5);
    ambientRef.current.osc.stop(ctx.currentTime + 1.6);
    ambientRef.current = null;
  }, []);

  return (
    <SoundContext.Provider value={{ isMuted, toggleMute, playHover, playClick, playWhoosh, playBassHit, playAmbient, stopAmbient }}>
      {children}
    </SoundContext.Provider>
  );
};
