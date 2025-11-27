// src/services/mockAIService.js

// This function simulates a call to the AI backend.
// It takes the current game state and user input, and returns a new game state.
// In a real application, this would be an API call.

export function getMockAIResponse(userInput, currentGameState) {
    console.log("Mock AI processing:", userInput);
    console.log("Current game state:", currentGameState);

    // Default response structure, mirroring the AI prompt schema
    const response = {
        narrative: "The AI is processing your request...",
        outcome: "NEUTRAL",
        stat_updates: null,
        inventory_updates: {
            add: [],
            remove: []
        },
        quest_update: null,
        game_over: false,
        player_actions: [], // To dynamically change the input UI
        skill_check: null // To request a dice roll from the player
    };

    // --- Simple Mock Logic ---
    if (userInput.toLowerCase().includes("skill check")) {
        if (userInput.toLowerCase().includes("success")) {
            response.narrative = "Dengan keahlian yang terasah, Anda berhasil menembus keamanan digital. Akses diberikan.";
            response.outcome = "SUCCESS";
        } else {
            response.narrative = "Percobaan Anda gagal. Alarm berbunyi dan pintu keamanan tertutup.";
            response.outcome = "FAILURE";
        }
        // Clear the skill check
        response.skill_check = null;
    } else if (userInput.toLowerCase().includes("retas") || userInput.toLowerCase().includes("hack")) {
        response.narrative = "Anda mencoba meretas mainframe. Dinding es digital menjulang di depan Anda. Anda butuh keahlian tinggi untuk ini.";
        response.outcome = "NEUTRAL";
        // Request a skill check from the player
        response.skill_check = { skill: "Hacking", target: 75 };
    } else if (userInput.toLowerCase().includes("lihat")) {
        response.narrative = "Anda melihat sekeliling. Lorong-lorong logam yang remang-remang diterangi oleh lampu neon yang berkedip-kedip. Di kejauhan, Anda melihat sebuah pintu berpanel tebal.";
        response.outcome = "NEUTRAL";
        // Provide dynamic actions
        response.player_actions = ["Dekati pintu", "Periksa panel di dinding", "Tetap di sini"];
    } else if (userInput.toLowerCase().includes("plasma cutter")) {
        response.narrative = "Anda menyalakan Plasma Cutter. Sinar laser memotong logam pintu dengan suara mendesis keras. Namun, alat itu memakan banyak energi!";
        response.outcome = "SUCCESS";
        response.stat_updates = { "Battery": -15 };
        response.inventory_updates.remove.push("Plasma Cutter");
    } else {
        response.narrative = `AI tidak mengerti maksud dari "${userInput}". Coba aksi yang lain.`;
        response.outcome = "FAILURE";
    }

    // Simulate a short delay to feel like a real API call
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(response);
        }, 500);
    });
}
