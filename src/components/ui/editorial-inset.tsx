import Image from "next/image";

import { cn } from "@/lib/utils";

type EditorialInsetProps = {
  src: string;
  alt: string;
  /** Texto en mono uppercase debajo de la imagen. */
  caption: string;
  /** Año o nota corta a la derecha del caption (opcional). */
  meta?: string;
  /** Aspecto de la imagen. Por defecto 4/3. */
  aspect?: "1/1" | "4/3" | "5/4" | "3/4" | "16/9";
  /** Alineación dentro del flujo de texto. */
  align?: "left" | "right" | "center";
  className?: string;
};

/**
 * Inset editorial — imagen pequeña con caption en mono. Pensado para
 * incrustar entre párrafos de cuerpo y dar variedad visual sin romper la
 * lectura. Server Component.
 */
export function EditorialInset({
  src,
  alt,
  caption,
  meta,
  aspect = "4/3",
  align = "left",
  className,
}: EditorialInsetProps) {
  return (
    <figure
      className={cn(
        "my-4 flex w-full max-w-[360px] flex-col gap-3",
        align === "right" && "ml-auto",
        align === "center" && "mx-auto",
        className,
      )}
    >
      <div
        className="relative w-full overflow-hidden rounded-xl border border-border bg-surface-2"
        style={{ aspectRatio: aspect.replace("/", " / ") }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="360px"
          className="object-cover"
        />
      </div>
      <figcaption className="flex items-baseline justify-between gap-3 font-mono text-[11px] uppercase tracking-widest text-muted">
        <span className="text-text-soft">{caption}</span>
        {meta && <span>{meta}</span>}
      </figcaption>
    </figure>
  );
}
