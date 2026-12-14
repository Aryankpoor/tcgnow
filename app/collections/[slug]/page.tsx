import { CollectionPage } from "@/components/draft-pages";

export default async function Collection({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <CollectionPage slug={slug} />;
}
