<script lang="ts">
  import HighlandCow from './animals/HighlandCow.svelte';
  import Alpaca from './animals/Alpaca.svelte';
  import Penguin from './animals/Penguin.svelte';
  import Hills from './scenery/Hills.svelte';
  import Cloud from './scenery/Cloud.svelte';
  import Tree from './scenery/Tree.svelte';

  /** `festive`: Christmas variant – snowy meadow, falling snow, Santa hats and a fir tree. */
  let { festive = false }: { festive?: boolean } = $props();

  // Deterministic snowflakes: horizontal position, size, fall duration and start offset.
  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const flakes = Array.from({ length: 36 }, () => ({
    left: rnd() * 100,
    size: 4 + rnd() * 6,
    duration: 9 + rnd() * 9,
    delay: -rnd() * 18,
    drift: (rnd() - 0.5) * 40,
  }));
</script>

<!--
  A meadow around the wheel; the highland cow peeks out from behind it, penguin and
  alpaca stand in the grass (with a soft shadow below).
  All positions are relative to the stage (100% width = wheel diameter).
-->
{#if festive}
  <div class="snow">
    {#each flakes as f}
      <span
        style:left="{f.left}%"
        style:--size="{f.size}px"
        style:--drift="{f.drift}px"
        style:animation-duration="{f.duration}s"
        style:animation-delay="{f.delay}s"
      ></span>
    {/each}
  </div>
{/if}

<div class="meadow" class:snowy={festive}><Hills snowy={festive} /><div class="ground"></div></div>

{#if festive}
  <div class="grounded tree snowy">
    <div class="shadow"></div>
    <div class="figure"><Tree /></div>
  </div>
{/if}

<div class="animal cow"><HighlandCow {festive} /></div>

<div class="grounded penguin" class:snowy={festive}>
  <div class="shadow"></div>
  <div class="figure"><Penguin {festive} /></div>
</div>

<div class="grounded alpaca" class:snowy={festive}>
  <div class="shadow"></div>
  <div class="figure"><Alpaca {festive} /></div>
</div>

<div class="cloud cloud-a"><Cloud /></div>
<div class="cloud cloud-b"><Cloud /></div>

<style>
  .meadow,
  .animal,
  .grounded,
  .cloud {
    position: absolute;
  }
  .meadow :global(svg),
  .animal :global(svg),
  .grounded :global(svg),
  .cloud :global(svg) {
    display: block;
    width: 100%;
    height: 100%;
  }

  /* Rolling hills with plain ground below, reaching past the screen edge. */
  .meadow {
    left: -80%;
    width: 260%;
    top: 80%;
  }
  .meadow :global(svg) {
    height: auto;
    aspect-ratio: 6;
  }
  .ground {
    height: 100vh;
    margin-top: -1px;
    background-color: #c6e3ad;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='70'%3E%3Cg stroke='%23a6d08f' stroke-width='2' stroke-linecap='round' fill='none'%3E%3Cpath d='M14 22q1-5 4-8M58 48q-1-5-4-8M96 16q1-5 4-8M84 62q-1-5-4-8M30 60q1-5 4-8'/%3E%3C/g%3E%3Ccircle cx='72' cy='28' r='3.2' fill='%23fff'/%3E%3Ccircle cx='72' cy='28' r='1.3' fill='%23ffcf4a'/%3E%3C/svg%3E");
  }
  .meadow.snowy .ground {
    background-color: #fbfdff;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='70'%3E%3Cg fill='%23d3e3f2'%3E%3Ccircle cx='14' cy='18' r='1.4'/%3E%3Ccircle cx='58' cy='46' r='1.1'/%3E%3Ccircle cx='96' cy='14' r='1.3'/%3E%3Ccircle cx='84' cy='60' r='1.1'/%3E%3Ccircle cx='30' cy='58' r='1.2'/%3E%3C/g%3E%3C/svg%3E");
  }

  /* Falling snow behind the wheel, filling the whole wheel area (its container is the
     containing block for fixed elements because it is a size container). */
  .snow {
    position: fixed;
    inset: 0;
    overflow: hidden;
  }
  .snow span {
    position: absolute;
    top: 0;
    width: var(--size);
    height: var(--size);
    border-radius: 50%;
    background: #fff;
    box-shadow: 0 0 3px rgba(120, 150, 190, 0.45);
    opacity: 0.9;
    animation: fall linear infinite;
  }
  @keyframes fall {
    from { transform: translate(0, -20px); }
    to { transform: translate(var(--drift), 100cqh); }
  }
  @media (prefers-reduced-motion: reduce) {
    .snow { display: none; }
  }

  .animal {
    aspect-ratio: 1;
  }
  .animal :global(svg),
  .figure :global(svg) {
    filter: drop-shadow(0 3px 4px rgba(90, 60, 45, 0.15));
  }

  /* An animal standing in the grass with a soft shadow below. */
  .grounded > * {
    position: absolute;
    left: 0;
    width: 100%;
  }
  .figure {
    bottom: 6%;
    height: 100%;
  }
  .shadow {
    bottom: 3%;
    left: 15%;
    width: 70%;
    height: 12%;
    border-radius: 50%;
    background: radial-gradient(closest-side, rgba(70, 110, 50, 0.35), transparent);
  }
  .snowy .shadow {
    background: radial-gradient(closest-side, rgba(90, 120, 160, 0.3), transparent);
  }

  .cloud {
    aspect-ratio: 2;
    opacity: 0.9;
  }

  /* Landscape: room beside the wheel. */
  .cow { width: 22%; left: -13%; top: 34%; rotate: -10deg; }
  .penguin { width: 20%; aspect-ratio: 1; left: -15%; bottom: -1%; }
  .alpaca { width: 38%; aspect-ratio: 140 / 110; right: -27%; bottom: -2%; }
  .cloud-a { width: 20%; left: -27%; top: 52%; }
  .cloud-b { width: 17%; right: -24%; top: 40%; }
  .tree { width: 20%; aspect-ratio: 4 / 5; left: -33%; bottom: 6%; }

  /* Portrait: little room beside the wheel, so the animals hug its corners. */
  @media (orientation: portrait) {
    .meadow { top: 86%; }
    .cow { width: 17%; left: -2%; top: calc(var(--wheel-top) + 1%); rotate: -14deg; }
    .penguin { width: 16%; left: 0; bottom: -4%; }
    .alpaca { width: 29%; right: -3%; bottom: -4%; }
    .cloud,
    .tree { display: none; }
  }
</style>
