import { HydrateClient } from "@/trpc/server";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/home/hero-section";
import { MoodGrid } from "@/components/home/mood-grid";
import { JourneySection } from "@/components/home/journey-section";
import { GuidanceSection } from "@/components/home/guidance-section";
import { CTASection } from "@/components/home/cta-section";

export default async function Home() {
	return (
		<HydrateClient>
			<div className="flex min-h-screen flex-col w-full selection:bg-primary/30">
				<Header />
				<main className="flex-1 flex flex-col w-full">
					<HeroSection>
						<MoodGrid />
					</HeroSection>
					<JourneySection />
					<GuidanceSection />
					<CTASection />
				</main>
				<Footer />
			</div>
		</HydrateClient>
	);
}
