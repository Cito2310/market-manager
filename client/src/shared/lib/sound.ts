let context: AudioContext | null = null;

const getContext = (): AudioContext => {
    context ??= new AudioContext();
    if (context.state === "suspended") void context.resume();
    return context;
};

const tone = (audio: AudioContext, frequency: number, start: number, duration: number) => {
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.type = "square";
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.15, start + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(gain).connect(audio.destination);
    oscillator.start(start);
    oscillator.stop(start + duration);
};

export const playErrorSound = () => {
    const audio = getContext();
    const now = audio.currentTime;
    tone(audio, 440, now, 0.12);
    tone(audio, 220, now + 0.14, 0.22);
};
