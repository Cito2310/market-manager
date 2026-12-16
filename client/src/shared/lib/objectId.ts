const toHex = (bytes: Uint8Array): string => Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");

export const createObjectId = (): string => {
    const timestamp = Math.floor(Date.now() / 1000)
        .toString(16)
        .padStart(8, "0");
    return timestamp + toHex(crypto.getRandomValues(new Uint8Array(8)));
};
