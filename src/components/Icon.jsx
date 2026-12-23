function IconBase({
	size = 16,
	viewBox = "0 0 24 24",
	fill,
	stroke,
	strokeWidth,
	className,
	ariaLabel,
	title,
	children,
}) {
	return (
		<svg
			width={size}
			height={size}
			viewBox={viewBox}
			fill={fill}
			stroke={stroke}
			strokeWidth={strokeWidth}
			className={className}
			aria-label={ariaLabel}
		>
			<title>{title}</title>
			{children}
		</svg>
	);
}

export function StarIcon({ size = 16 }) {
	return (
		<IconBase
			size={size}
			fill="currentColor"
			className="text-primary"
			ariaLabel="Star rating"
			title="Star rating"
		>
			<path d="M12 2l3.09 6.26L19.41 9.27 14.75 14.17 15.55 20.09 12 17 8.45 20.09 9.25 14.17 4.59 9.27 8.91 8.26z" />
		</IconBase>
	);
}

export function CalendarIcon({ size = 16 }) {
	return (
		<IconBase
			size={size}
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			ariaLabel="Calendar release date"
			title="Calendar release date"
		>
			<rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
			<line x1="16" y1="2" x2="16" y2="6" />
			<line x1="8" y1="2" x2="8" y2="6" />
			<line x1="3" y1="10" x2="21" y2="10" />
		</IconBase>
	);
}

export function CloseIcon({ size = 20 }) {
	return (
		<IconBase
			size={size}
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			ariaLabel="Close"
			title="Close"
		>
			<line x1="18" y1="6" x2="6" y2="18" />
			<line x1="6" y1="6" x2="18" y2="18" />
		</IconBase>
	);
}
