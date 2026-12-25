'use client'

import { useEffect, useState } from 'react'

const READING_LINE = 0.3

function sectionAboveReadingLine(ids: ReadonlyArray<string>) {
	const line = window.innerHeight * READING_LINE
	let active = ids[0]
	for (const id of ids) {
		const top = document.getElementById(id)?.getBoundingClientRect().top
		if (top !== undefined && top <= line) active = id
	}
	return active
}

export function useActiveSection(ids: ReadonlyArray<string>) {
	const [active, setActive] = useState(ids[0])
	useEffect(() => {
		let frame = 0
		const update = () => {
			cancelAnimationFrame(frame)
			frame = requestAnimationFrame(() =>
				setActive(sectionAboveReadingLine(ids)),
			)
		}
		update()
		window.addEventListener('scroll', update, { passive: true })
		window.addEventListener('resize', update)
		return () => {
			cancelAnimationFrame(frame)
			window.removeEventListener('scroll', update)
			window.removeEventListener('resize', update)
		}
	}, [ids])
	return active
}
