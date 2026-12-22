import Link from "next/link";
export default function Crumbs({ items }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <ol>{items.map(([href, label], i) => (
        <li key={label}>{i < items.length - 1 ? <Link href={href}>{label}</Link> : <span aria-current="page">{label}</span>}</li>
      ))}</ol>
    </nav>
  );
}
