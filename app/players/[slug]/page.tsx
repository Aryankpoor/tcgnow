import { EntityPage } from "@/components/draft-pages";

export default async function Player({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const name = decodeURIComponent(slug).replaceAll("-", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
  return <EntityPage kind="Player" name={name} />;
}
