/** Draw at 2x resolution so map sprites and the selected DOM marker stay sharp. */
export const createJourneyPin = (color: string, order?: number): HTMLCanvasElement => {
  const canvas = document.createElement('canvas');
  canvas.width = 80;
  canvas.height = 96;
  canvas.style.width = '40px';
  canvas.style.height = '48px';
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Map marker canvas unavailable');
  context.scale(2, 2);
  context.beginPath();
  context.moveTo(20, 45);
  context.bezierCurveTo(15, 37, 4, 29, 4, 18);
  context.arc(20, 18, 16, Math.PI, 0);
  context.bezierCurveTo(36, 29, 25, 37, 20, 45);
  context.closePath();
  context.fillStyle = color;
  context.fill();
  context.strokeStyle = '#ffffff';
  context.lineWidth = 2.5;
  context.stroke();
  context.fillStyle = '#ffffff';
  if (order != null && Number.isInteger(order) && order > 0) {
    context.font = `700 ${order > 99 ? 11 : 14}px sans-serif`;
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText(String(order), 20, 18.5);
  } else {
    // A winding route with two endpoints, rather than a location/current-position dot.
    context.lineWidth = 2;
    context.lineCap = 'round';
    context.beginPath();
    context.moveTo(15, 12);
    context.lineTo(24, 12);
    context.bezierCurveTo(29, 12, 29, 18, 24, 18);
    context.lineTo(17, 18);
    context.bezierCurveTo(12, 18, 12, 24, 17, 24);
    context.lineTo(25, 24);
    context.stroke();
    for (const [x, y] of [[14, 12], [26, 24]]) {
      context.beginPath();
      context.arc(x, y, 3, 0, Math.PI * 2);
      context.fill();
    }
  }
  return canvas;
};

/**
 * Round badge pin: white disc with a primary glyph, or a filled primary disc when selected.
 * Drawn at 2x with room for its own shadow; the tail tip sits at the bottom centre.
 */
export const createBadgePin = (color: string, order?: number, selected = false): HTMLCanvasElement => {
  const canvas = document.createElement('canvas');
  canvas.width = 88;
  canvas.height = 100;
  canvas.style.width = '44px';
  canvas.style.height = '50px';
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Map marker canvas unavailable');
  context.scale(2, 2);
  const cx = 22, cy = 20, r = 17;
  context.save();
  context.shadowColor = 'rgba(15, 31, 74, 0.28)';
  context.shadowBlur = 5;
  context.shadowOffsetY = 1.5;
  context.beginPath();
  context.arc(cx, cy, r, Math.PI * 0.6, Math.PI * 0.4);
  context.lineTo(cx, 46);
  context.closePath();
  context.fillStyle = selected ? color : '#ffffff';
  context.fill();
  context.restore();
  if (selected) {
    context.strokeStyle = '#ffffff';
    context.lineWidth = 2.5;
    context.stroke();
  }
  const ink = selected ? '#ffffff' : color;
  context.fillStyle = ink;
  context.strokeStyle = ink;
  if (order != null && Number.isInteger(order) && order > 0) {
    context.font = `600 ${order > 99 ? 11 : 14}px sans-serif`;
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText(String(order), cx, cy + 0.5);
  } else {
    // MUI LocationOnOutlined (24px grid), so the map pin matches the app's location icon.
    const size = 19;
    context.translate(cx - size / 2, cy - size / 2);
    context.scale(size / 24, size / 24);
    context.fill(new Path2D('M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7M7 9c0-2.76 2.24-5 5-5s5 2.24 5 5c0 2.88-2.88 7.19-5 9.88C9.92 16.21 7 11.85 7 9'), 'evenodd');
    context.beginPath();
    context.arc(12, 9, 2.5, 0, Math.PI * 2);
    context.fill();
  }
  return canvas;
};

export const getBadgePinImage = (color: string, order?: number): ImageData => {
  const canvas = createBadgePin(color, order);
  return canvas.getContext('2d')!.getImageData(0, 0, canvas.width, canvas.height);
};

export const getJourneyPinImage = (color: string, order?: number): ImageData => {
  const canvas = createJourneyPin(color, order);
  return canvas.getContext('2d')!.getImageData(0, 0, canvas.width, canvas.height);
};

export const createCurrentLocationDot = (color: string, label: string): HTMLDivElement => {
  const dot = document.createElement('div');
  dot.setAttribute('role', 'img');
  dot.setAttribute('aria-label', label);
  Object.assign(dot.style, {
    width: '20px', height: '20px', borderRadius: '50%',
    backgroundColor: color, border: '3px solid #ffffff', boxSizing: 'border-box',
    boxShadow: `0 0 0 7px color-mix(in srgb, ${color} 22%, transparent), 0 2px 6px #00000030`,
  });
  return dot;
};

/**
 * Stretchable stadium behind a pin label (MapLibre icon-text-fit). Drawn at 2x:
 * only the straight middle stretches, so the rounded ends keep their shape at any text width.
 */
export const getLabelPillImage = (fill: string, stroke?: string) => {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 56;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Map marker canvas unavailable');
  const inset = stroke ? 1 : 0;
  context.beginPath();
  context.roundRect(inset, inset, 64 - inset * 2, 56 - inset * 2, 28 - inset);
  context.fillStyle = fill;
  context.fill();
  if (stroke) {
    context.strokeStyle = stroke;
    context.lineWidth = 2;
    context.stroke();
  }
  return {
    image: context.getImageData(0, 0, 64, 56),
    options: {
      pixelRatio: 2,
      stretchX: [[28, 36]] as [number, number][],
      stretchY: [[27, 29]] as [number, number][],
      content: [28, 4, 36, 52] as [number, number, number, number],
    },
  };
};
