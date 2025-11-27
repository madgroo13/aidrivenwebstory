<script>
  import { playerActions, skillCheck } from '../stores/gameStore.js';
  import { createEventDispatcher } from 'svelte';

  const dispatch = createEventDispatcher();
  let userInput = '';

  function handleTextInput() {
    dispatch('userInput', userInput);
    userInput = '';
  }

  function handleActionClick(action) {
    dispatch('userInput', action);
  }

  function handleDiceRoll() {
    const roll = Math.floor(Math.random() * 20) + 1;
    dispatch('diceRoll', { ...$skillCheck, roll });
  }
</script>

<div class="input-area">
  {#if $skillCheck}
    <button on:click={handleDiceRoll}>Roll D20 for {$skillCheck.skill} (Target: {$skillCheck.target})</button>
  {:else if $playerActions && $playerActions.length > 0}
    {#each $playerActions as action}
      <button on:click={() => handleActionClick(action)}>{action}</button>
    {/each}
  {:else}
    <input type="text" bind:value={userInput} placeholder="Apa tindakan Anda selanjutnya?" on:keydown={(e) => e.key === 'Enter' && handleTextInput()}>
    <button on:click={handleTextInput}>ACT</button>
  {/if}
</div>
