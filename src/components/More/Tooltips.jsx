import { useEffect } from 'react';

export default function Tooltips() {
	useEffect(() => {
		let cleanup = undefined;
		// Dynamically import Bootstrap JS only for this component
		import('bootstrap').then(({ Tooltip }) => {
			const elements = document.querySelectorAll('[data-bs-toggle="tooltip"]');
			const instances = Array.from(elements).map((el) => new Tooltip(el));
			cleanup = () => instances.forEach((inst) => inst.dispose());
		});
		return () => {
			if (cleanup) cleanup();
		};
	}, []);

	return (
		<div className="container py-3">
			<h5 className="mb-3">Tooltips (Bootstrap)</h5>
			<div className="d-flex gap-2 flex-wrap">
				<button type="button" className="btn btn-outline-primary" data-bs-toggle="tooltip" data-bs-title="Top tooltip">
					Hover me (Top)
				</button>
				<button type="button" className="btn btn-outline-secondary" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-title="Right tooltip">
					Hover me (Right)
				</button>
				<button type="button" className="btn btn-outline-success" data-bs-toggle="tooltip" data-bs-placement="bottom" data-bs-title="Bottom tooltip">
					Hover me (Bottom)
				</button>
				<button type="button" className="btn btn-outline-danger" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="Left tooltip">
					Hover me (Left)
				</button>
			</div>
		</div>
	);
}

