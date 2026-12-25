import { notFound } from "next/navigation";

/** Any unknown path under `/[lang]` renders the localized not-found page. */
export default function CatchAllNotFound() {
  notFound();
}
