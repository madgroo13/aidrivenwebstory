import { writable } from 'svelte/store';

// Narrative text from the AI
export const narrative = writable("");

// Outcome of the last action ('SUCCESS', 'FAILURE', 'NEUTRAL')
export const outcome = writable("NEUTRAL");

// Player's stats (e.g., { "health": 100, "mana": 50 })
export const playerStats = writable({});

// Player's inventory (e.g., [{ name: "Sword", ... }])
export const inventory = writable([]);

// The current main quest
export const activeQuest = writable("");

// Game over flag
export const gameOver = writable(false);

// A log of all messages (AI, user, system) for the chat display
export const chatHistory = writable([]);

// For dynamic actions provided by the AI (e.g., ["Open door", "Look under bed"])
export const playerActions = writable([]);

// For handling dice rolls requested by the AI
export const skillCheck = writable(null); // e.g., { skill: "Hacking", target: 75 }

// The current visual theme
export const theme = writable('scifi');
