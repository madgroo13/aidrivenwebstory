<script>
  import { inventory } from '../stores/gameStore.js';

  function inspectItem(item) {
    // This will be wired up to the game logic later
    console.log("Inspecting:", item);
  }
</script>

<div class="panel">
  <h3>Inventory</h3>
  <div class="inventory-grid" id="inventory-container">
    {#each $inventory as item}
      <div class="inv-item" on:click={() => inspectItem(item)}>
        <div class="item-icon">{item.icon}</div>
        <div class="item-name">{item.name}</div>
        <div class="tooltip">
          <strong>{item.name}</strong><br>
          <i style="font-size:0.9em; opacity:0.8">{item.desc}</i><br>
          <div style="margin-top:4px;">
            {#each item.tags as tag}
              <span class="tag-pill">{tag}</span>
            {/each}
          </div>
        </div>
      </div>
    {/each}
  </div>
</div>
