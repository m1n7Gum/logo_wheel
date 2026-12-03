<script lang="ts">
  import SantaHat from '../SantaHat.svelte';

  let { festive = false }: { festive?: boolean } = $props();
</script>

<svg viewBox="0 0 120 120" aria-hidden="true" overflow="visible">
  <g stroke="#5b4033" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">
    <!-- feet -->
    <ellipse cx="47" cy="109" rx="10" ry="5" fill="#f6a33b" />
    <ellipse cx="73" cy="109" rx="10" ry="5" fill="#f6a33b" />
    <!-- wings: right resting, left waving -->
    <path d="M 88 60 C 100 68 104 84 99 90 C 95 93 88 82 85 72 Z" fill="#3d4f6e" />
    <path d="M 33 58 C 22 50 13 38 16 31 C 20 27 31 39 38 50 Z" fill="#3d4f6e" />
    <!-- body -->
    <path d="M 60 16 C 85 16 95 44 95 70 C 95 96 81 108 60 108 C 39 108 25 96 25 70 C 25 44 35 16 60 16 Z" fill="#3d4f6e" />
  </g>
  <!-- face and belly -->
  <path
    d="M 60 35 C 52 28 37 32 37 49 C 37 57 40 62 40 70 C 40 92 48 101 60 101 C 72 101 80 92 80 70 C 80 62 83 57 83 49 C 83 32 68 28 60 35 Z"
    fill="#fffaf2"
  />
  <path d="M 41 25 C 46 21 52 19.5 57 19.5" fill="none" stroke="#7088ad" stroke-width="2.6" stroke-linecap="round" />
  <!-- scarf -->
  <g stroke="#5b4033" stroke-width="2.2" stroke-linejoin="round">
    <path d="M 72 84 L 75 101 L 84 99 L 80 82 Z" fill="#e8705d" />
    <path d="M 29 73 Q 60 86 91 73 L 91 81 Q 60 95 29 81 Z" fill="#ef7d6b" />
  </g>
  <path d="M 40 79 l 2 -4 M 52 83 l 2 -4 M 64 83 l 2 -4 M 76 80 l 2 -4" stroke="#ffd9cf" stroke-width="2" stroke-linecap="round" />
  <!-- eyes -->
  <ellipse cx="49" cy="52" rx="4.3" ry="5.2" fill="#2b1d14" />
  <ellipse cx="71" cy="52" rx="4.3" ry="5.2" fill="#2b1d14" />
  <circle cx="50.6" cy="50" r="1.7" fill="#fff" />
  <circle cx="72.6" cy="50" r="1.7" fill="#fff" />
  <circle cx="47.8" cy="54.6" r="0.8" fill="#fff" />
  <circle cx="69.8" cy="54.6" r="0.8" fill="#fff" />
  <!-- beak -->
  <path
    d="M 54.5 60 Q 60 57.5 65.5 60 Q 62 67.5 60 67.5 Q 58 67.5 54.5 60 Z"
    fill="#f6a33b"
    stroke="#5b4033"
    stroke-width="1.8"
    stroke-linejoin="round"
  />
  {#if festive}
    <SantaHat x={60} y={23} scale={1.15} rotate={-8} />
  {/if}
</svg>
