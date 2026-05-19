import { notFound } from "next/navigation";
import {
  getParagraphPost,
  PARAGRAPH_POST_IDS,
  generateParagraphMetadata,
} from "@/lib/paragraph";
import { ParagraphPage } from "@/components/Paragraph/ParagraphPage";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const post = await getParagraphPost(PARAGRAPH_POST_IDS.BRING_YOUR_OWN_AGENT);
  return generateParagraphMetadata(post);
}

export default async function BringYourOwnAgentPage() {
  const post = await getParagraphPost(PARAGRAPH_POST_IDS.BRING_YOUR_OWN_AGENT);

  if (!post) {
    notFound();
  }

  return <ParagraphPage post={post} />;
}
