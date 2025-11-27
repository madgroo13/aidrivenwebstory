<script>
  import { chatHistory } from '../stores/gameStore.js';
  import { afterUpdate } from 'svelte';

  let chatArea;

  afterUpdate(() => {
    if (chatArea) {
      chatArea.scrollTop = chatArea.scrollHeight;
    }
  });
</script>

<div class="chat-area" bind:this={chatArea}>
  {#each $chatHistory as message}
    <div class="message msg-{message.type}">
      {@html message.text}
    </div>
  {/each}
</div>
