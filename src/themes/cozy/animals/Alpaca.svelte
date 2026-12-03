<!-- A cosy alpaca lying in the grass, head turned to the viewer. viewBox 140 × 110. -->
<script lang="ts">
  import SantaHat from '../SantaHat.svelte';

  let { festive = false }: { festive?: boolean } = $props();
</script>

<svg viewBox="0 0 140 110" aria-hidden="true" overflow="visible">
  <g stroke="#5b4033" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">
    <!-- tail -->
    <circle cx="127" cy="79" r="6.5" fill="#fff7ec" />
    <!-- fluffy body -->
    <path
      d="M 47 95 C 41 89 44 79 52 78 C 53 69 64 65 71 70 C 75 62 89 62 93 69 C 99 63 112 65 114 73 C 123 72 129 82 124 91 C 128 98 122 104 115 102 L 53 102 C 47 103 44 99 47 95 Z"
      fill="#fff7ec"
    />
    <!-- saddle blanket -->
    <path d="M 82 69 C 88 64 104 64 110 70 L 111 87 C 103 91 88 91 80 87 Z" fill="#7fc8b8" />
    <!-- curved woolly neck -->
    <path
      d="M 52 88 Q 45 84 47 77 Q 43 71 46 65 Q 43 59 47 53 L 48 47 L 70 47 C 71 57 72 68 76 78 C 70 87 59 90 52 88 Z"
      fill="#fff7ec"
    />
    <!-- ears -->
    <path d="M 44 24 C 37 16 37 5 41 2 C 48 5 50 15 50 24 Z" fill="#f3e2c8" />
    <path d="M 72 24 C 79 16 79 5 75 2 C 68 5 66 15 66 24 Z" fill="#f3e2c8" />
    <!-- head -->
    <ellipse cx="58" cy="38" rx="18.5" ry="16" fill="#fff7ec" />
    <!-- wool top knot -->
    <path d="M 41 30 C 37 21 43 14 50 17 C 52 8 64 8 66 17 C 73 14 79 21 75 30 C 70 25 64 29 58 27 C 52 29 46 25 41 30 Z" fill="#fffdf8" />
  </g>
  <!-- blanket pattern -->
  <path d="M 81.5 75 C 90 71 104 71 110.6 75 M 82.5 82 C 91 79 104 79 111 82" fill="none" stroke="#f39bb0" stroke-width="3" />
  <path d="M 88 78.5 l 3 0 M 95 78.5 l 3 0 M 102 78.5 l 3 0" stroke="#ffd36e" stroke-width="2.4" stroke-linecap="round" />
  <path d="M 83 89 l -1 4 M 90 90.4 l 0 4 M 97 90.6 l 0 4 M 104 90 l 0 4 M 110 88.6 l 1 4" stroke="#f39bb0" stroke-width="2" stroke-linecap="round" />
  <!-- inner ears -->
  <path d="M 43.6 20.5 C 40 15 40 9.5 41.6 7.5 C 45 10 46.6 15 46.6 20.5 Z" fill="#f7b9b9" />
  <path d="M 72.4 20.5 C 76 15 76 9.5 74.4 7.5 C 71 10 69.4 15 69.4 20.5 Z" fill="#f7b9b9" />
  <!-- wool curls -->
  <path d="M 58 96 q 3 -3 6 0 M 116 92 q 3 -3 6 0 M 56 66 q 3 -2 0 -5 M 62 78 q 3 -2 0 -5" fill="none" stroke="#e6d3b5" stroke-width="2" stroke-linecap="round" />
  <!-- face -->
  <ellipse cx="51" cy="38" rx="3.6" ry="4.4" fill="#2b1d14" />
  <ellipse cx="65" cy="38" rx="3.6" ry="4.4" fill="#2b1d14" />
  <circle cx="52.4" cy="36.4" r="1.4" fill="#fff" />
  <circle cx="66.4" cy="36.4" r="1.4" fill="#fff" />
  <path d="M 47.6 35.6 l -2.4 -1.4 M 68.4 35.6 l 2.4 -1.4" stroke="#2b1d14" stroke-width="1.5" stroke-linecap="round" />
  <ellipse cx="58" cy="47.5" rx="8" ry="5.6" fill="#f3e2c8" stroke="#5b4033" stroke-width="2" />
  <path d="M 55.5 45.3 Q 58 47 60.5 45.3 M 58 46.9 L 58 48.7 M 55.2 50.3 Q 58 52.8 60.8 50.3" fill="none" stroke="#5b4033" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
  {#if festive}
    <SantaHat x={58} y={20} scale={0.72} rotate={-10} stroke={3} />
  {/if}
</svg>
