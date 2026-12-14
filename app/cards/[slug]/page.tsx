import { CardPage } from "@/components/draft-pages";

export default async function Card({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const name = decodeURIComponent(slug).replaceAll("-", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
  return <CardPage name={name} />;
}
