import Link from "next/link";
import { site } from "@/lib/content";

export default function Crumbs({ items }) {
  const ld = { "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: items.map(([href, label], i) => ({ "@type": "ListItem", position: i + 1, name: label, item: `${site.url}${href === "/" ? "" : href}` })) };
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <ol>{items.map(([href, label], i) => (
        <li key={label}>{i < items.length - 1 ? <Link href={href}>{label}</Link> : <span aria-current="page">{label}</span>}</li>
      ))}</ol>
    </nav>
  );
}
