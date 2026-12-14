import { EntityPage } from "@/components/draft-pages";

export default async function Team({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const name = decodeURIComponent(slug).replaceAll("-", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
  return <EntityPage kind="Team" name={name} />;
}
