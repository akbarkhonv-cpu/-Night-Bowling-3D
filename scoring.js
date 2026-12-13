/**
 * Professional 10-Frame Bowling Scoring Engine
 * Calculates cumulative frame scores adhering to USBC rules (Strikes, Spares, 10th frame bonuses).
 */

function calculateBowlingScore(rolls) {
    let frameScores = [];
    let cumulativeScore = 0;
    let rollIndex = 0;

    for (let frame = 0; frame < 10; frame++) {
        if (rollIndex >= rolls.length) break;

        // Strike
        if (rolls[rollIndex] === 10) {
            let next1 = rolls[rollIndex + 1] !== undefined ? rolls[rollIndex + 1] : 0;
            let next2 = rolls[rollIndex + 2] !== undefined ? rolls[rollIndex + 2] : 0;
            let frameScore = 10 + next1 + next2;
            cumulativeScore += frameScore;
            frameScores.push({
                frame: frame + 1,
                rolls: ['X'],
                score: cumulativeScore
            });
            rollIndex += 1;
        } 
        // Spare
        else if (rollIndex + 1 < rolls.length && rolls[rollIndex] + rolls[rollIndex + 1] === 10) {
            let next1 = rolls[rollIndex + 2] !== undefined ? rolls[rollIndex + 2] : 0;
            let frameScore = 10 + next1;
            cumulativeScore += frameScore;
            frameScores.push({
                frame: frame + 1,
                rolls: [rolls[rollIndex], '/'],
                score: cumulativeScore
            });
            rollIndex += 2;
        } 
        // Open Frame (or incomplete frame)
        else {
            let roll1 = rolls[rollIndex] !== undefined ? rolls[rollIndex] : 0;
            let roll2 = rolls[rollIndex + 1] !== undefined ? rolls[rollIndex + 1] : 0;
            let frameScore = roll1 + roll2;
            cumulativeScore += frameScore;
            frameScores.push({
                frame: frame + 1,
                rolls: [roll1, roll2 === 0 ? '-' : roll2],
                score: cumulativeScore
            });
            rollIndex += 2;
        }
    }

    return {
        frameScores: frameScores,
        totalScore: cumulativeScore
    };
}

// Export for Node.js testing if available
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calculateBowlingScore };
}
