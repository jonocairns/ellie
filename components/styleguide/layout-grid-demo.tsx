import { layoutGrid, widths } from "@/tokens/tokens";

type Device = "phone" | "tablet" | "desktop";

/**
 * Example screen sizes to draw, in px. These are illustrations, not design
 * values: the gutters, columns and gaps all come from the layout grid
 * tokens, so the drawings update when the tokens change.
 */
const examples: Record<Device, { label: string; width: number; height: number }> = {
  phone: { label: "Phone", width: 390, height: 844 },
  tablet: { label: "Tablet", width: 1024, height: 768 },
  desktop: { label: "Desktop", width: 1440, height: 900 },
};

/** Wireframe blocks: which columns they span on each device. */
const wireframe: Record<
  Device,
  {
    heading: number;
    lines: [number, number];
    button: number;
    cardsPerRow: number;
    cardHeight: number;
  }
> = {
  phone: { heading: 4, lines: [4, 3], button: 2, cardsPerRow: 1, cardHeight: 200 },
  tablet: { heading: 6, lines: [5, 4], button: 2, cardsPerRow: 2, cardHeight: 260 },
  desktop: { heading: 8, lines: [6, 5], button: 2, cardsPerRow: 3, cardHeight: 300 },
};

function measure(device: Device) {
  const { width } = examples[device];
  const gutter = layoutGrid.gutter[device];
  const columns = layoutGrid.columns[device];
  const gap = layoutGrid.gap[device];
  const contentWidth = Math.min(width - 2 * gutter, widths.content);
  const left = (width - contentWidth) / 2;
  const columnWidth = (contentWidth - (columns - 1) * gap) / columns;
  /** x position and width of a block starting at column `start` (0-based). */
  const span = (start: number, count: number) => ({
    x: left + start * (columnWidth + gap),
    width: count * columnWidth + (count - 1) * gap,
  });
  return { gutter, columns, gap, contentWidth, left, columnWidth, span };
}

function Block({
  x,
  y,
  width,
  height,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
}) {
  return (
    <rect
      fill="var(--color-surface-raised)"
      fillOpacity={0.85}
      height={height}
      rx={6}
      stroke="var(--color-muted-foreground)"
      strokeOpacity={0.5}
      vectorEffect="non-scaling-stroke"
      width={width}
      x={x}
      y={y}
    />
  );
}

function DeviceFrame({ device }: { device: Device }) {
  const { label, width, height } = examples[device];
  const m = measure(device);
  const w = wireframe[device];
  const bezel = device === "phone" ? 18 : 24;
  const columns = Array.from({ length: m.columns }, (_, i) => m.span(i, 1));
  const full = m.span(0, m.columns);
  const cardSpan = m.columns / w.cardsPerRow;
  const cardRows = device === "phone" ? 2 : 1;
  const cards = Array.from({ length: w.cardsPerRow * cardRows }, (_, i) => ({
    ...m.span((i % w.cardsPerRow) * cardSpan, cardSpan),
    y: 332 + Math.floor(i / w.cardsPerRow) * (w.cardHeight + m.gap),
  }));
  const effectiveGutter = Math.round(m.left);

  return (
    <figure
      className="grid content-start gap-3"
      style={{ flexGrow: width, flexBasis: 0 }}
    >
      <svg
        aria-labelledby={`grid-${device}-caption`}
        className="h-auto w-full"
        role="img"
        viewBox={`0 0 ${width + bezel * 2} ${height + bezel * 2}`}
      >
        <title>{`${label} wireframe on a ${m.columns}-column grid`}</title>
        <rect
          fill="var(--color-surface-subtle)"
          height={height + bezel * 2}
          rx={bezel * 1.5}
          stroke="var(--color-border)"
          vectorEffect="non-scaling-stroke"
          width={width + bezel * 2}
        />
        <g transform={`translate(${bezel} ${bezel})`}>
          <rect
            fill="var(--color-background)"
            height={height}
            rx={bezel / 2}
            width={width}
          />
          {columns.map((column) => (
            <rect
              fill="var(--color-accent)"
              fillOpacity={0.16}
              height={height}
              key={column.x}
              width={column.width}
              x={column.x}
            />
          ))}
          <Block height={40} width={full.width} x={full.x} y={24} />
          <Block height={56} {...m.span(0, w.heading)} y={112} />
          <Block height={16} {...m.span(0, w.lines[0])} y={184} />
          <Block height={16} {...m.span(0, w.lines[1])} y={212} />
          <Block height={40} {...m.span(0, w.button)} y={252} />
          {cards.map((card) => (
            <Block
              height={w.cardHeight}
              key={`${card.x}-${card.y}`}
              width={card.width}
              x={card.x}
              y={card.y}
            />
          ))}
          <Block height={32} width={full.width} x={full.x} y={height - 56} />
        </g>
      </svg>
      <figcaption className="grid gap-1" id={`grid-${device}-caption`}>
        <span className="type-body font-semibold">
          {label} · {m.columns} columns
        </span>
        <span className="type-small text-muted-foreground">
          Drawn at {width}px wide · gutter {m.gutter}px
          {effectiveGutter > m.gutter
            ? ` (${effectiveGutter}px here, as content stops at ${widths.content}px)`
            : ""}{" "}
          · column {Math.round(m.columnWidth)}px · gap {m.gap}px
        </span>
      </figcaption>
    </figure>
  );
}

/** Wireframe pages on a phone, tablet and desktop, showing the layout grid. */
export function LayoutGridDemo() {
  return (
    <div className="grid gap-6">
      <div className="overflow-x-auto">
        <div className="flex min-w-content flex-row items-start gap-8 tablet:min-w-0">
          <DeviceFrame device="phone" />
          <DeviceFrame device="tablet" />
          <DeviceFrame device="desktop" />
        </div>
      </div>
      <p className="type-small flex items-center gap-2 text-muted-foreground">
        <span
          aria-hidden="true"
          className="h-4 w-8 rounded-small bg-accent opacity-25"
        />
        Tinted stripes are columns. The space between them is the gap; the space at each
        edge is the gutter. Grey blocks are wireframe content snapped to the columns.
      </p>
    </div>
  );
}
