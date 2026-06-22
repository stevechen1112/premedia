import SolutionCard from "@/components/cards/SolutionCard";
import SectionHeader from "@/components/shared/SectionHeader";
import { useSolutions, useSiteContent } from "@/hooks/useContent";
import { DEFAULT_SITE_CONTENT } from "@/lib/siteContent";

export default function SolutionSection() {
  const { data: solutions = [] } = useSolutions();
  const { data: sc = DEFAULT_SITE_CONTENT } = useSiteContent();
  const home = sc.home;

  return (
    <section className="bg-[#F5F7FA] py-16 border-y border-gray-100">
      <div className="max-w-[1280px] mx-auto px-4">
        <SectionHeader
          title={home.solutionSectionTitle}
          href="/solutions"
          linkText={home.sectionLinkText}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {solutions.map((solution) => (
            <SolutionCard key={solution.id} solution={solution} />
          ))}
        </div>
      </div>
    </section>
  );
}
