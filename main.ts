/**
 * @author William Lemon
 * @version 1.0.0
 * @date 2025-11-21
 * @fileoverview Check whether a contestant qualifies for the heavyweight pie eating contest.
 */

// INPUT: Contestant's weight 
const weight: number = 101.5;

// CONSTANTS: Allowed range
const targetWeight: number = 91;
const allowedDifference: number = 14;

// PROCESS: Determine allowed weight range
const minWeight: number = targetWeight - allowedDifference;
const maxWeight: number = targetWeight + allowedDifference;

// OUTPUT: Echo input
console.log(`How much do you weigh? ${weight}`);

// CHECK ELIGIBILITY
if (weight >= minWeight && weight <= maxWeight) {
  console.log(`You may enter the contest.`);
} else {
  console.log(`You are not eligible for the contest.`);
}

console.log("\nDone.");