export default function Button({ variant = "primary", children, className = "", ...props }) {
	const base =
		"px-4 py-2 font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2";
	const variants = {
		primary: "bg-primary text-primary-foreground hover:bg-primary/90",
		secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
	};
	return (
		<button type="button" className={`${base} ${variants[variant]} ${className}`} {...props}>
			{children}
		</button>
	);
}
