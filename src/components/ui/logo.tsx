export function Logo({ className = "w-6 h-6" }: { className?: string }) {
	return (
		<svg
			aria-label="Mood and Ayah Logo"
			className={className}
			fill="none"
			role="img"
			viewBox="0 0 24 24"
			xmlns="http://www.w3.org/2000/svg"
		>
			{/* Nuqta (Diamond) - The Heart / The Point of Focus */}
			<path
				d="M12 3.5 L14.5 6 L12 8.5 L9.5 6 Z"
				fill="var(--color-primary, #19e65e)"
			/>
			{/* Book / Du'a Hands - The Ayah */}
			<path
				d="M4 15C7.5 15 10.5 17 12 20C13.5 17 16.5 15 20 15"
				stroke="currentColor"
				strokeLinecap="round"
				strokeLinejoin="round"
				strokeWidth="1.5"
			/>
			{/* Book Spine / Vertical connection */}
			<path
				d="M12 20V11"
				stroke="currentColor"
				strokeLinecap="round"
				strokeLinejoin="round"
				strokeWidth="1.5"
			/>
		</svg>
	);
}
