// No verificado por humano
const MINUTE = 60_000;

export const durationMs = (from: Date | string, to: Date | string = new Date()) =>
    Math.max(0, new Date(to).getTime() - new Date(from).getTime());

export const formatDuration = (ms: number) => {
    const totalMinutes = Math.floor(ms / MINUTE);
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    if (hours === 0) return `${minutes} min`;
    return `${hours} h ${String(minutes).padStart(2, "0")} min`;
};
