import type { CSSProperties } from "react";

export interface MeshBlobConfig {
  /** CSS width (e.g. "72%", "260px") */
  width: string;
  /** CSS height (e.g. "68%", "240px") */
  height: string;
  /** CSS fill color */
  color: string;
  top?: string;
  right?: string;
  bottom?: string;
  left?: string;
  /** Opacity from 0 to 1 */
  opacity?: number;
  /** Gaussian blur radius in px */
  blurPx?: number;
}

export interface TealMeshBackgroundProps {
  /** Base foundation color (defaults to BRIPHA primary teal #12616D) */
  baseColor?: string;
  /** Overlapping blurred colour shapes */
  blobs: MeshBlobConfig[];
  /** Optional subtle hairline grid overlay above the blurred mesh */
  showGrid?: boolean;
  /** Grid cell size in px when showGrid is true */
  gridSizePx?: number;
  className?: string;
}

/**
 * Decorative organic teal mesh background built from overlapping,
 * heavily blurred colour shapes clipped by the parent card.
 */
export function TealMeshBackground({
  baseColor = "#12616D",
  blobs,
  showGrid = false,
  gridSizePx = 32,
  className = "",
}: TealMeshBackgroundProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 overflow-hidden select-none ${className}`}
      style={{ backgroundColor: baseColor }}
    >
      {blobs.map((blob, index) => {
        const style: CSSProperties = {
          width: blob.width,
          height: blob.height,
          backgroundColor: blob.color,
          opacity: blob.opacity ?? 0.85,
          filter: `blur(${blob.blurPx ?? 64}px)`,
          transform: "translate3d(0, 0, 0)",
          top: blob.top,
          right: blob.right,
          bottom: blob.bottom,
          left: blob.left,
        };

        return (
          <span
            key={index}
            className="absolute block rounded-full"
            style={style}
          />
        );
      })}

      {showGrid && (
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255, 255, 255, 0.065) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.065) 1px, transparent 1px)",
            backgroundSize: `${gridSizePx}px ${gridSizePx}px`,
          }}
        />
      )}
    </div>
  );
}
