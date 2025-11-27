<script>
  import { Router, Route } from "svelte-routing";
  import Game from './routes/Game.svelte';
  import { theme } from './stores/gameStore.js';
  import { onMount } from 'svelte';

  onMount(() => {
    const unsubscribe = theme.subscribe(value => {
      document.body.setAttribute('data-theme', value);
    });
    return unsubscribe;
  });
</script>

<Router>
  <Route path="/" component="{Game}" />
</Router>
