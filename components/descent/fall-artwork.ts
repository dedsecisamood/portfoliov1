import { portrait } from "../../content/portfolio";
import { asset } from "../../content/asset";

export const canvasWidth = 520;
export const canvasHeight = Math.round(canvasWidth * portrait.height / portrait.width);
export const canvasPad = 46;
// Head and hand positions are normalized to each sprite. The yo-yo uses the same hand coordinates.
const release = { name: "release", src: asset("/images/siam-space-release-scream.webp"), head: 0.42, hand: [0.14, 0.40], string: 56, swing: -9 } as const;
const spaceGlide = { name: "glide", src: asset("/images/siam-space-glide-gasp.webp"), head: 0.30, hand: [0.055, 0.545], string: 66, swing: 15 } as const;
export const poses = [
  { name: "seated", src: "", head: 0.475, hand: [0.088, 0.370], string: 46, swing: 0 },
  release,
  spaceGlide,
  { name: "roll", src: asset("/images/siam-space-roll-scream.webp"), head: 0.64, hand: [0.12, 0.36], string: 73, swing: -14 },
  { ...spaceGlide, src: asset("/images/siam-space-glide-bracing.webp"), swing: 5 },
  { ...release, swing: -16 },
  { name: "bank", src: asset("/images/siam-fall-bank-scream.webp"), head: 0.43, hand: [0.06, 0.47], string: 61, swing: -16 },
  { name: "tumble", src: asset("/images/siam-fall-tumble.webp"), head: 0.75, hand: [0.93, 0.60], string: 50, swing: 15 },
  { ...spaceGlide, src: asset("/images/siam-space-glide-shout.webp"), swing: 9 },
  { name: "landing", src: asset("/images/siam-fall-landing.webp"), head: 0.59, hand: [0.07, 0.32], string: 45, swing: -25 },
] as const;
export const expressionScale = { seated: 0, release: 0.10, glide: 0, roll: 0.13, bank: 0.15, tumble: 0.07, landing: 0 };
type ArtPlacement = { image: HTMLImageElement; offsetY: number; headShift: number };
export const baselineOffset = (index: number) => poses[index].name === "landing" ? 0.064 : 0;

const clampUnit = (value: number) => Math.max(0, Math.min(1, value));

// Let the upper body lead the legs during a pose change. A soft band keeps
// the two silhouettes from appearing as two people across the entire frame.
export function poseBlend(progress: number, height: number, bandWidth: number) {
  const mixture = clampUnit((progress - height * (1 - bandWidth)) / bandWidth);
  return mixture * mixture * (3 - 2 * mixture);
}

// Let the upper torso flex while the shoes hold their positions.
export function bendAt(height: number, amount: number) {
  const weight = clampUnit((0.68 - height) / 0.58);
  return amount * weight * weight * (3 - 2 * weight);
}

// Trace only the person at the seated handoff, where the original illustration
// includes chair pixels behind the shoulders, hands, and between the legs.
export const seatedCutout = "M530 28L640 58L672 110L666 170L642 215L640 262L700 284L762 318L822 398L880 478L940 502L986 566L994 604L962 642L930 664L905 650L905 690L942 760L962 900L978 1050L994 1150L1004 1228L1052 1296L1052 1342L940 1338L830 1312L806 1278L790 1200L778 1100L758 1000L738 920L696 866L652 800L600 742L540 742L470 800L442 880L432 1000L412 1100L404 1180L404 1222L380 1254L300 1268L236 1258L232 1222L268 1160L268 1080L254 960L250 850L262 760L290 690L310 620L302 540L232 512L182 482L132 506L100 516L68 472L58 430L94 394L150 360L196 378L226 430L268 440L300 390L322 318L352 278L420 240L480 250L478 200L468 150L430 120L424 88L452 48Z";

export function paintPortrait(
  context: CanvasRenderingContext2D,
  from: ArtPlacement,
  to: ArtPlacement,
  silhouette: Path2D,
  cutSeated: boolean,
  progress: number,
  bend: number,
  bandWidth: number,
) {
  context.setTransform(1, 0, 0, 1, 0, 0);
  context.clearRect(0, 0, canvasWidth + 2 * canvasPad, canvasHeight);

  function paint({ image, offsetY, headShift }: ArtPlacement, incoming: boolean) {
    context.save();
    if (cutSeated && !incoming) {
      context.setTransform(canvasWidth / portrait.width, 0, 0, canvasHeight / portrait.height, canvasPad, 0);
      context.clip(silhouette);
    }
    const shiftY = offsetY * canvasHeight;
    const flex = headShift + (cutSeated && !incoming ? 0 : bend);
    if (progress === 0 && flex === 0) {
      context.setTransform(1, 0, 0, 1, 0, 0);
      context.drawImage(image, canvasPad, shiftY, canvasWidth, canvasHeight);
      context.restore();
      return;
    }

    context.globalCompositeOperation = incoming ? "lighter" : "source-over";
    const ratio = image.naturalHeight / canvasHeight;
    // Horizontal bands let the silhouette bend and blend without stretching the whole sprite.
    const band = progress === 0 ? 28 : 10;
    for (let top = 0; top < canvasHeight; top += band) {
      const height = Math.min(band, canvasHeight - top);
      const row = top / canvasHeight;
      const blend = poseBlend(progress, (top + height / 2) / canvasHeight, bandWidth);
      const alpha = incoming ? blend : 1 - blend;
      if (alpha < 0.004) continue;
      const sourceTop = Math.max(0, top - shiftY);
      const drawTop = Math.max(top, shiftY);
      const drawHeight = Math.min(top + height - drawTop, canvasHeight - sourceTop);
      if (drawHeight <= 0) continue;
      context.globalAlpha = alpha;
      const shift = bendAt(row, flex);
      const shear = (bendAt((top + height) / canvasHeight, flex) - shift) / height;
      context.setTransform(1, 0, shear, 1, canvasPad + shift - shear * top, 0);
      context.drawImage(image, 0, sourceTop * ratio, image.naturalWidth, drawHeight * ratio, 0, drawTop, canvasWidth, drawHeight);
    }
    context.restore();
  }

  paint(from, false);
  if (progress > 0) paint(to, true);
}
