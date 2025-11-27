<script>
  import { theme } from '../stores/gameStore.js';
  import { gameData } from '../data.js';
  import { playerStats, inventory, activeQuest, chatHistory } from '../stores/gameStore.js';

  function setTheme(newTheme) {
    theme.set(newTheme);
    const data = gameData[newTheme];
    playerStats.set(data.stats);
    inventory.set(data.items);
    activeQuest.set(data.quest);
    chatHistory.set([{ text: `<strong>[SYSTEM]</strong> Genre changed to: ${newTheme.toUpperCase()}`, type: 'system' }, { text: data.intro, type: 'ai' }]);
  }
</script>

<div class="debug-bar">
  <span style="align-self:center; color:#888;">GENRE SELECTOR:</span>
  <button class="debug-btn" on:click={() => setTheme('scifi')}>Sci-Fi (Cyberpunk)</button>
  <button class="debug-btn" on:click={() => setTheme('horror')}>Horror (Mansion)</button>
  <button class="debug-btn" on:click={() => setTheme('romance')}>Romance (School)</button>
</div>
