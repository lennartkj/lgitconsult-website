import HomeContent from "@/components/home/HomeContent";

// Set revalidation time for ISR
export const revalidate = 60;

// Generate SEO metadata
export async function generateMetadata() {
  return {
    title: 'LGIT Consult — Websites, Webanwendungen und KI-Integration in Leipzig',
    description:
      'Websites, Webanwendungen und KI-Integration zum Festpreis für Kanzleien, Praxen, Architekten, Immobilien und Manufakturen in Leipzig. Derzeit mit 35 bis 60 % der förderfähigen Kosten SAB-bezuschussbar, vorbehaltlich Bewilligung.',
  };
}

export default function HomePage() {
  return <HomeContent />;
}
