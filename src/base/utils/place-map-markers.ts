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
