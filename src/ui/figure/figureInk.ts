export const FIGURE_INK = {
	ink: { color: 'var(--figure-ink)', opacity: 0.82 },
	muted: { color: 'var(--figure-ink)', opacity: 0.42 },
	line: { color: 'var(--figure-ink)', opacity: 0.3 },
	faint: { color: 'var(--figure-ink)', opacity: 0.18 },
	wash: { color: 'var(--figure-ink)', opacity: 0.04 },
	solid: { color: 'var(--figure-ink)', opacity: 1 },
	blue: { color: 'var(--figure-blue)', opacity: 1 },
	orange: { color: 'var(--figure-orange)', opacity: 1 },
	paper: { color: 'var(--background)', opacity: 1 },
}

export type FigureInk = keyof typeof FIGURE_INK
