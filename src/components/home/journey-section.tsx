const STEPS = [
	{
		n: "01",
		title: "Name what you feel",
		body: "Start with honesty. No mood is too small, too heavy, or too complicated to bring here.",
	},
	{
		n: "02",
		title: "Receive what speaks",
		body: "An ayah, a hadith, or a word from a scholar — drawn from sources that have endured centuries.",
	},
	{
		n: "03",
		title: "Sit with it",
		body: "Read slowly. Let the words meet the feeling. There is no action required beyond presence.",
	},
	{
		n: "04",
		title: "Return when needed",
		body: "The heart changes. Come back. Different states open different doors.",
	},
];

export function JourneySection() {
	return (
		<section
			className="w-full px-6 py-24 md:px-12"
			id="how-it-works"
			style={{ background: "oklch(97.5% 0.006 145)" }}
		>
			<div className="mx-auto max-w-7xl">
				{/* Section label */}
				<div className="mb-16 flex items-center gap-4">
					<div className="h-px w-8 bg-primary/50" />
					<p
						className="font-medium text-primary uppercase tracking-[0.2em]"
						style={{ fontSize: "0.68rem" }}
					>
						How it works
					</p>
				</div>

				{/* Steps — horizontal ruled layout on desktop, stacked on mobile */}
				<div className="grid grid-cols-1 gap-0 md:grid-cols-4">
					{STEPS.map((step, i) => (
						<div
							className="relative flex flex-col gap-5 border-t py-8 md:border-t md:pr-10"
							key={step.n}
							style={{ borderColor: "oklch(88% 0.008 145)" }}
						>
							{/* Step number */}
							<span
								className="font-light text-slate-300 tabular-nums"
								style={{ fontSize: "0.7rem", letterSpacing: "0.05em" }}
							>
								{step.n}
							</span>

							{/* Title */}
							<h3
								className="font-semibold text-slate-800 leading-snug"
								style={{
									fontSize: "clamp(1rem, 2vw, 1.125rem)",
									letterSpacing: "-0.02em",
								}}
							>
								{step.title}
							</h3>

							{/* Body */}
							<p
								className="font-light text-slate-500 leading-[1.75]"
								style={{ fontSize: "0.8125rem" }}
							>
								{step.body}
							</p>

							{/* Connector — a thin primary dot between steps, desktop only */}
							{i < STEPS.length - 1 && (
								<span
									aria-hidden="true"
									className="absolute top-[-1px] right-0 hidden h-px w-10 md:block"
									style={{ background: "oklch(88% 0.008 145)" }}
								/>
							)}
						</div>
					))}
				</div>

				{/* Closing annotation — editorial footnote style */}
				<p
					className="mt-16 font-light text-slate-300 leading-relaxed"
					style={{ fontSize: "0.75rem" }}
				>
					All guidance is drawn from the Qur&rsquo;an, authenticated hadith
					collections, and classical scholars. Sources are cited in full.
				</p>
			</div>
		</section>
	);
}
