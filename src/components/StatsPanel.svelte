<script>
  import { playerStats } from '../stores/gameStore.js';
</script>

<div class="panel">
  <div class="avatar-placeholder">🤖</div>
  <h3>Character Stats</h3>
  <div id="dynamic-stats">
    {#each Object.entries($playerStats) as [key, val]}
      <div class="stat-row">
        <div class="stat-label"><span>{key}</span> <span>{val}%</span></div>
        <div class="progress-bar"><div class="progress-fill" style="width: {val}%"></div></div>
      </div>
    {/each}
  </div>
</div>
