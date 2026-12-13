/**
 * Automated Test Suite for Night Bowling Scoring Engine
 * Tests: Perfect Game (300), All Spares of 5 (150), All Gutter Balls (0)
 */

const { calculateBowlingScore } = require('./scoring.js');

function runTests() {
    console.log("========================================");
    console.log("   NIGHT BOWLING SCORING TEST SUITE     ");
    console.log("========================================");

    let passed = 0;
    let failed = 0;

    // Test 1: Perfect Game (300)
    // 12 consecutive strikes (10 frames + 2 bonus rolls in frame 10)
    const perfectRolls = [10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10];
    const result300 = calculateBowlingScore(perfectRolls);
    if (result300.totalScore === 300) {
        console.log("✓ TEST 1 PASSED: Perfect Game scored 300");
        passed++;
    } else {
        console.error(`✕ TEST 1 FAILED: Perfect Game scored ${result300.totalScore}, expected 300`);
        failed++;
    }

    // Test 2: All Spares of 5 (150)
    // 10 frames of (5, 5) plus 1 bonus roll of 5 in frame 10 (21 rolls total)
    const spareRolls = [5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5];
    const result150 = calculateBowlingScore(spareRolls);
    if (result150.totalScore === 150) {
        console.log("✓ TEST 2 PASSED: All Spares of 5 scored 150");
        passed++;
    } else {
        console.error(`✕ TEST 2 FAILED: All Spares of 5 scored ${result150.totalScore}, expected 150`);
        failed++;
    }

    // Test 3: All Gutter Balls (0)
    // 20 rolls of 0
    const gutterRolls = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    const result0 = calculateBowlingScore(gutterRolls);
    if (result0.totalScore === 0) {
        console.log("✓ TEST 3 PASSED: All Gutter Balls scored 0");
        passed++;
    } else {
        console.error(`✕ TEST 3 FAILED: All Gutter Balls scored ${result0.totalScore}, expected 0`);
        failed++;
    }

    console.log("========================================");
    console.log(`Results: ${passed} Passed, ${failed} Failed`);
    console.log("========================================");

    if (failed > 0) {
        process.exit(1);
    }
}

runTests();
