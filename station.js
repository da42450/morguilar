const spiral = document.querySelector("[data-spiral]");
const ink = spiral.getContext("2d");

// Draw soft, curved bands that remain centered on the composition at each size.
function drawSpiral() {
  const { clientWidth: width, clientHeight: height } = spiral;
  if (!width || !height) return;

  const scale = Math.min(window.devicePixelRatio || 1, 2);
  spiral.width = Math.round(width * scale);
  spiral.height = Math.round(height * scale);
  ink.scale(scale, scale);

  const originX = width * (width <= 720 ? .52 : .56);
  const originY = height * .55;
  const radius = Math.hypot(width, height);
  const sectors = 10;
  const steps = 32;
  const slice = 2 * Math.PI / sectors;
  ink.fillStyle = "rgba(208, 246, 255, .24)";

  function point(angle, fraction) {
    const turn = angle + 1.36 * Math.pow(fraction, .78);
    return [
      originX + radius * fraction * Math.cos(turn),
      originY + radius * fraction * Math.sin(turn)
    ];
  }

  for (let sector = 0; sector < sectors; sector++) {
    const angle = sector * slice;
    ink.beginPath();
    ink.moveTo(originX, originY);
    for (let i = 1; i <= steps; i++) ink.lineTo(...point(angle, i / steps));
    for (let i = steps; i >= 0; i--) ink.lineTo(...point(angle + slice * .43, i / steps));
    ink.closePath();
    ink.fill();
  }
}

if (ink) {
  drawSpiral();
  new ResizeObserver(drawSpiral).observe(spiral);
}
