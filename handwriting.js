'use strict';

// Classifier trained on EMNIST Letters (Cohen, Afshar, Tapson and van Schaik).
// It classifies each cell independently of the expected answer.
let handwritingModel;

function loadHandwritingModel() {
  handwritingModel ??= fetch('./handwriting-model.json').then(response => {
    if (!response.ok) throw new Error('Modello di scrittura non disponibile');
    return response.json();
  }).then(({ letters, layers }) => ({
    letters,
    layers: layers.map(({ size, values }) => {
      const bytes = Uint8Array.from(atob(values), char => char.charCodeAt(0));
      return { size, weights: new Float32Array(bytes.buffer) };
    })
  })).catch(error => {
    handwritingModel = null;
    throw error;
  });
  return handwritingModel;
}

function normalizeHandwrittenLetter(canvas) {
  const { width, height } = canvas;
  const pixels = canvas.getContext('2d').getImageData(0, 0, width, height).data;
  const alpha = (x, y) => pixels[(y * width + x) * 4 + 3];
  let left = width, right = -1, top = height, bottom = -1;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (alpha(x, y) < 32) continue;
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y);
    }
  }

  const glyphWidth = right - left + 1;
  const glyphHeight = bottom - top + 1;
  const longest = Math.max(glyphWidth, glyphHeight);
  if (longest < 14) return null;
  const scaledWidth = Math.max(1, Math.round(16 * glyphWidth / longest));
  const scaledHeight = Math.max(1, Math.round(16 * glyphHeight / longest));
  const offsetX = Math.floor((20 - scaledWidth) / 2);
  const offsetY = Math.floor((20 - scaledHeight) / 2);
  const result = new Float32Array(400);
  for (let y = 0; y < scaledHeight; y++) {
    const sy = Math.max(top, Math.min(bottom, top + (y + .5) * glyphHeight / scaledHeight - .5));
    const ay = Math.floor(sy), by = Math.min(ay + 1, bottom), fy = sy - ay;
    for (let x = 0; x < scaledWidth; x++) {
      const sx = Math.max(left, Math.min(right, left + (x + .5) * glyphWidth / scaledWidth - .5));
      const ax = Math.floor(sx), bx = Math.min(ax + 1, right), fx = sx - ax;
      const upper = alpha(ax, ay) * (1 - fx) + alpha(bx, ay) * fx;
      const lower = alpha(ax, by) * (1 - fx) + alpha(bx, by) * fx;
      result[(offsetY + y) * 20 + offsetX + x] = (upper * (1 - fy) + lower * fy) / 255;
    }
  }
  return result;
}

function classifyHandwrittenLetter(vector, model) {
  let inputs = vector;
  model.layers.forEach(({ size, weights }, layer) => {
    const output = new Float32Array(size);
    const biasOffset = size * inputs.length;
    for (let unit = 0; unit < size; unit++) {
      let sum = weights[biasOffset + unit];
      for (let i = 0; i < inputs.length; i++) sum += inputs[i] * weights[unit * inputs.length + i];
      output[unit] = layer === model.layers.length - 1 ? sum : Math.max(0, sum);
    }
    inputs = output;
  });

  const peak = Math.max(...inputs);
  const values = Array.from(inputs, logit => Math.exp(logit - peak));
  const sum = values.reduce((total, value) => total + value, 0);
  const first = values.indexOf(1);
  const second = Math.max(...values.filter((_, index) => index !== first));
  if (1 / sum < .68 || (1 - second) / sum < .27) return '?';
  return model.letters[first];
}
