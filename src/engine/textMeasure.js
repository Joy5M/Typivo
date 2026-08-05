// ==========================================
// Measure Text Width
// ==========================================

let canvas = document.createElement("canvas");

let ctx = canvas.getContext("2d");

export function measureText(text, font) {

  ctx.font = font;

  return ctx.measureText(text).width;

}