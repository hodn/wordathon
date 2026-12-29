// Small helpers shared by the game views. Scoring mirrors wordathon-server's GameHandler.

export const sortedPlayers = (room) =>
    Object.values(room?.players || {})
        .filter(Boolean)
        .sort((a, b) => b.points - a.points);

// Points a word is worth to the player who entered it.
// result: 2 = found first, 1 = already found by someone else, 0 = not accepted.
export const wordPoints = (word, result) => {
    if (!result) return 0;
    const len = word.length;
    return 20 * len + (len > 4 ? 300 : 0) + (result === 2 ? 50 : 0);
};

// Upper bound shown while building a word (assumes it is valid and found first).
export const potentialPoints = (word) => (word.length >= 3 ? wordPoints(word, 2) : 0);

export const isGameOver = (room) => Boolean(room) && room.round > 0 && !room.inRound && room.round === room.settings.numberOfRounds;
