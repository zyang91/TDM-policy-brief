/**
 * Colours for the WebGL map layers. MapLibre paints on a canvas and needs
 * plain colour strings, so these mirror the design.md palette (and the
 * matching OKLCH tokens in styles/tokens.css) in one place.
 */
export const mapPalette = {
  field: '#153D64', // --color-field (navy)
  evidence: '#26968B', // --color-evidence (teal)
  evidenceText: '#1c6f67',
  seal: '#E5AA42', // --color-seal (gold)
  sealInk: '#9A6A12', // --color-seal-ink
  sealText: '#5a3d06',
  paper: '#F7F9FA', // --color-paper
  muted: '#536170', // --color-muted
}
