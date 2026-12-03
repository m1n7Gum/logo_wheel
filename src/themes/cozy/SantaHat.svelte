<svelte:options namespace="svg" />

<script lang="ts">
  /**
   * A floppy Santa hat for the Christmas variant. Drawn with the brim centred on (0, 0),
   * about 40 units wide and 36 tall; place it with x/y/scale/rotate in the parent's units.
   */
  let {
    x,
    y,
    scale = 1,
    rotate = 0,
    flip = false,
    stroke = 2.6,
  }: { x: number; y: number; scale?: number; rotate?: number; flip?: boolean; stroke?: number } = $props();
</script>

<g
  transform="translate({x} {y}) rotate({rotate}) scale({flip ? -scale : scale} {scale})"
  stroke="#5b4033"
  stroke-width={stroke}
  stroke-linejoin="round"
  stroke-linecap="round"
>
  <path d="M -16 -2 C -14 -20 -4 -32 10 -34 C 18 -35 24 -30 26 -24 C 20 -26 15 -25 13 -21 C 14 -14 15 -7 16 -2 Z" fill="#e0483e" />
  <path d="M -9 -10 C -6 -18 0 -24 6 -27" fill="none" stroke="#f07a6e" stroke-width={stroke * 0.8} />
  <rect x="-19" y="-7" width="38" height="10" rx="5" fill="#fffdf8" />
  <circle cx="26" cy="-23" r="5.5" fill="#fffdf8" />
</g>
