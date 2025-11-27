<script>
  import { activeQuest } from '../stores/gameStore.js';
</script>

<div style="margin-top: auto; border-top: 1px solid var(--secondary); padding-top:10px;">
  <h3 style="border:none; margin-bottom:5px;">Active Quest</h3>
  <div id="quest-display" style="font-size: 0.9em; color: var(--accent);">
    > {$activeQuest || 'No active quest.'}
  </div>
</div>
