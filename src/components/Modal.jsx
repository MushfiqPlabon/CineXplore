import { useEffect } from "react";
import { CloseIcon } from "./Icon";

export default function Modal({ onClose, ariaLabel, children }) {
	useEffect(() => {
		const handleKeyDown = (e) => {
			if (e.key === "Escape") onClose();
		};
		document.addEventListener("keydown", handleKeyDown);
		document.body.classList.add("overflow-y-hidden");
		return () => {
			document.removeEventListener("keydown", handleKeyDown);
			document.body.classList.remove("overflow-y-hidden");
		};
	}, [onClose]);

	return (
		<div
			className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
			onClick={(e) => {
				if (e.target === e.currentTarget) onClose();
			}}
			onKeyDown={(e) => {
				if (e.key === "Escape") onClose();
			}}
			role="dialog"
			aria-modal="true"
			aria-label={ariaLabel}
			tabIndex={-1}
		>
			<div className="relative bg-card rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
				<button
					type="button"
					className="absolute top-4 right-4 z-10 p-2 rounded-full text-foreground hover:bg-secondary transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
					onClick={onClose}
					aria-label="Close"
				>
					<CloseIcon size={20} />
				</button>
				{children}
			</div>
		</div>
	);
}
