import { serializeJsonLd } from "@/lib/seo";

/** Renders a JSON-LD script tag with safely escaped content. */
export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
