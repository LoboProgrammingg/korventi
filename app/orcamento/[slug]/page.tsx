import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProposalExperience } from "@/components/proposal-experience";
import { getProposal, PROPOSALS } from "@/data/proposals";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return Object.keys(PROPOSALS).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const proposal = getProposal(slug);

  if (!proposal) {
    return {
      title: "Proposta Não Encontrada | Korventi Technologies",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: `Proposta Comercial Exclusiva — ${proposal.clientNames} | Korventi`,
    description: `Proposta reservada de engenharia de software para ${proposal.clientNames}: ${proposal.projectTitle}.`,
    robots: {
      index: false,
      follow: false,
      googleBot: { index: false, follow: false },
    },
    openGraph: {
      title: `Proposta Comercial — ${proposal.clientNames}`,
      description: proposal.projectTitle,
      type: "website",
    },
  };
}

export default async function ProposalPage({ params }: Props) {
  const { slug } = await params;
  const proposal = getProposal(slug);

  if (!proposal) {
    notFound();
  }

  return <ProposalExperience proposal={proposal} />;
}
