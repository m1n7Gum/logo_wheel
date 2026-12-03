<script lang="ts">
  import SantaHat from '../SantaHat.svelte';

  let { festive = false }: { festive?: boolean } = $props();
</script>

<svg viewBox="0 0 120 120" aria-hidden="true" overflow="visible">
  <g stroke="#5b4033" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">
    <!-- horns -->
    <path d="M 36 37 C 24 37 13 30 10 17 C 17 23 27 26 39 28 Z" fill="#f7eedb" />
    <path d="M 84 37 C 96 37 107 30 110 17 C 103 23 93 26 81 28 Z" fill="#f7eedb" />
    <!-- ears -->
    <ellipse cx="24" cy="53" rx="12" ry="6.5" transform="rotate(18 24 53)" fill="#c96a32" />
    <ellipse cx="96" cy="53" rx="12" ry="6.5" transform="rotate(-18 96 53)" fill="#c96a32" />
    <!-- head -->
    <path d="M 60 26 C 84 26 91 44 91 62 C 91 86 80 104 60 104 C 40 104 29 86 29 62 C 29 44 36 26 60 26 Z" fill="#d97e3e" />
  </g>
  <ellipse cx="23" cy="53" rx="7" ry="3" transform="rotate(18 23 53)" fill="#f0a988" />
  <ellipse cx="97" cy="53" rx="7" ry="3" transform="rotate(-18 97 53)" fill="#f0a988" />
  <!-- shaggy fur -->
  <path d="M 34 70 q 4 4 2 9 M 86 70 q -4 4 -2 9 M 39 84 q 3 3 2 7 M 81 84 q -3 3 -2 7" fill="none" stroke="#b5622b" stroke-width="2" stroke-linecap="round" />
  <!-- eyes peeking out under the fringe -->
  <ellipse cx="47" cy="66" rx="3.6" ry="4.3" fill="#2b1d14" />
  <ellipse cx="73" cy="66" rx="3.6" ry="4.3" fill="#2b1d14" />
  <circle cx="48.3" cy="64.6" r="1.4" fill="#fff" />
  <circle cx="74.3" cy="64.6" r="1.4" fill="#fff" />
  <!-- fringe, parted in the middle -->
  <path
    d="M 26 62 C 21 44 31 25 48 25 C 52 21 68 21 72 25 C 89 25 99 44 94 62 C 91 56 87 57 85 62 C 82 55 77 55 75 61 C 72 54 66 54 64 60 C 61 54 55 54 53 60 C 51 54 45 54 44 61 C 41 55 36 55 34 62 C 32 57 29 58 26 62 Z"
    fill="#eb9a55"
    stroke="#5b4033"
    stroke-width="2.6"
    stroke-linejoin="round"
  />
  <path
    d="M 60 26 C 56 33 51 40 46 50 M 60 26 C 64 33 69 40 74 50 M 52 28 C 46 34 39 42 34 53 M 68 28 C 74 34 81 42 86 53"
    fill="none"
    stroke="#c9733a"
    stroke-width="1.8"
    stroke-linecap="round"
  />
  <!-- flower (the Santa hat takes its place at Christmas) -->
  {#if !festive}
    <g transform="translate(83 34)" stroke="#5b4033" stroke-width="1.4">
      <circle cx="0" cy="-4" r="3.2" fill="#fff" />
      <circle cx="3.8" cy="-1.2" r="3.2" fill="#fff" />
      <circle cx="2.4" cy="3.3" r="3.2" fill="#fff" />
      <circle cx="-2.4" cy="3.3" r="3.2" fill="#fff" />
      <circle cx="-3.8" cy="-1.2" r="3.2" fill="#fff" />
      <circle r="2.4" fill="#ffcf4a" />
    </g>
  {/if}
  <!-- snout -->
  <ellipse cx="60" cy="86" rx="21" ry="13.5" fill="#f6cfa8" stroke="#5b4033" stroke-width="2.6" />
  <ellipse cx="52" cy="85" rx="2.6" ry="3.4" fill="#7a4430" />
  <ellipse cx="68" cy="85" rx="2.6" ry="3.4" fill="#7a4430" />
  <path d="M 55 94 Q 60 97.5 65 94" fill="none" stroke="#5b4033" stroke-width="2.2" stroke-linecap="round" />
  {#if festive}
    <SantaHat x={60} y={30} scale={1.05} rotate={7} />
  {/if}
</svg>
