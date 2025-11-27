<script>
  import { onMount } from 'svelte';
  import { narrative, outcome, playerStats, inventory, activeQuest, gameOver, chatHistory, playerActions, skillCheck, theme } from '../stores/gameStore.js';
  import { getMockAIResponse } from '../services/mockAIService.js';
  import { gameData } from '../data.js';

  import StatsPanel from '../components/StatsPanel.svelte';
  import InventoryPanel from '../components/InventoryPanel.svelte';
  import ChatArea from '../components/ChatArea.svelte';
  import InputArea from '../components/InputArea.svelte';
  import QuestPanel from '../components/QuestPanel.svelte';
  import DebugBar from '../components/DebugBar.svelte';

  onMount(() => {
    // Initialize the game with the scifi theme
    const data = gameData.scifi;
    playerStats.set(data.stats);
    inventory.set(data.items);
    activeQuest.set(data.quest);
    addMessage(data.intro, 'ai');
  });

  function addMessage(text, type) {
    chatHistory.update(history => [...history, { text, type }]);
  }

  async function handleUserInput(event) {
    const userInput = event.detail;
    addMessage(userInput, 'user');

    const currentState = {
      stats: $playerStats,
      inventory: $inventory,
      quest: $activeQuest,
    };

    const aiResponse = await getMockAIResponse(userInput, currentState);

    // Update stores with AI response
    narrative.set(aiResponse.narrative);
    addMessage(aiResponse.narrative, 'ai');
    outcome.set(aiResponse.outcome);
    if (aiResponse.stat_updates) {
      playerStats.update(stats => ({ ...stats, ...aiResponse.stat_updates }));
    }
    if (aiResponse.inventory_updates) {
      inventory.update(currentInventory => {
        let newInventory = [...currentInventory];
        // Add items
        if (aiResponse.inventory_updates.add && aiResponse.inventory_updates.add.length > 0) {
          newInventory.push(...aiResponse.inventory_updates.add);
        }
        // Remove items
        if (aiResponse.inventory_updates.remove && aiResponse.inventory_updates.remove.length > 0) {
          newInventory = newInventory.filter(item => !aiResponse.inventory_updates.remove.includes(item.name));
        }
        return newInventory;
      });
    }
    if (aiResponse.quest_update) {
      activeQuest.set(aiResponse.quest_update);
    }
    gameOver.set(aiResponse.game_over);
    playerActions.set(aiResponse.player_actions || []);
    skillCheck.set(aiResponse.skill_check || null);
  }

  async function handleDiceRoll(event) {
    const { roll, skill, target } = event.detail;
    addMessage(`You rolled a ${roll} for a ${skill} check (target: ${target})`, 'system');

    const outcome = roll >= target ? 'SUCCESS' : 'FAILURE';
    const userInput = `Skill check: ${skill}, roll: ${roll}, outcome: ${outcome}`;

    // Get the AI's response to the skill check
    handleUserInput({ detail: userInput });
  }
</script>

<DebugBar />
<div class="game-container">
  <StatsPanel />

  <div class="panel">
    <h3>Narrative Feed</h3>
    <ChatArea />
    <InputArea on:userInput={handleUserInput} on:diceRoll={handleDiceRoll} />
  </div>

  <div class="panel">
    <InventoryPanel />
    <QuestPanel />
  </div>
</div>
