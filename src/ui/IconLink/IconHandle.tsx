import type { ComponentType } from 'react'

type IconHandleProps = {
	handle: string
	icon?: ComponentType<{ className?: string }>
}

/** A handle with its icon before it. */
export function IconHandle({ handle, icon: Icon }: IconHandleProps) {
	return (
		<>
			{Icon && <Icon className='w-3 h-3 md:w-4 md:h-4' />}
			<span>{handle}</span>
		</>
	)
}
