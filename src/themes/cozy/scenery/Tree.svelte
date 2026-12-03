<script lang="ts" module>
  const BAUBLES: [number, number, string][] = [
    [38, 60, '#e0483e'], [62, 58, '#ffcf4a'], [50, 88, '#5cb8e6'],
    [30, 90, '#ffcf4a'], [70, 88, '#e0483e'], [50, 34, '#e0483e'],
  ];
</script>

<!-- A small decorated fir tree with snow on its tiers. viewBox 100 × 125. -->
<svg viewBox="0 0 100 125" aria-hidden="true" overflow="visible">
  <g stroke="#5b4033" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">
    <!-- trunk -->
    <rect x="43" y="100" width="14" height="19" rx="3" fill="#9a6a43" />
    <!-- three tiers, bottom first -->
    <path d="M 50 50 L 88 102 C 70 108 30 108 12 102 Z" fill="#5f9e6e" />
    <path d="M 50 30 L 80 74 C 64 80 36 80 20 74 Z" fill="#6aab78" />
    <path d="M 50 12 L 71 46 C 60 51 40 51 29 46 Z" fill="#78b885" />
  </g>
  <!-- snow on the tier edges -->
  <g fill="#fbfdff">
    <path d="M 16 101 C 32 106 68 106 84 101 C 80 98 74 100 70 98 C 64 101 56 98 50 100 C 44 98 36 101 30 98 C 26 100 20 98 16 101 Z" />
    <path d="M 24 73 C 38 78 62 78 76 73 C 72 70 66 72 62 70 C 57 73 52 70 48 72 C 43 70 38 73 34 70 C 30 72 27 70 24 73 Z" />
    <path d="M 32 45 C 42 49 58 49 68 45 C 65 42 60 44 57 42 C 53 45 47 42 43 44 C 40 42 36 44 32 45 Z" />
  </g>
  <!-- baubles -->
  {#each BAUBLES as [cx, cy, fill]}
    <circle {cx} {cy} r="4.2" {fill} stroke="#5b4033" stroke-width="1.8" />
    <circle cx={cx - 1.3} cy={cy - 1.3} r="1.2" fill="#fff" opacity="0.7" />
  {/each}
  <!-- star -->
  <path
    d="M 50 -1 L 53.5 7 L 62 7.6 L 55.5 13 L 57.6 21.4 L 50 16.8 L 42.4 21.4 L 44.5 13 L 38 7.6 L 46.5 7 Z"
    fill="#ffd34d"
    stroke="#5b4033"
    stroke-width="2.2"
    stroke-linejoin="round"
  />
</svg>
