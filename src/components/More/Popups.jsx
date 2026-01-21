import { useState } from 'react';

export default function Popups() {
	const [open, setOpen] = useState(false);

	return (
		<div className="container py-3">
			<h5 className="mb-3">Popups (Modal)</h5>
			<button className="btn btn-primary" onClick={() => setOpen(true)}>
				Open Modal
			</button>

			{/* Simple Bootstrap-styled modal driven by React state */}
			{open && (
				<>
					<div className="modal show" tabIndex="-1" style={{ display: 'block' }} role="dialog" aria-modal="true">
						<div className="modal-dialog">
							<div className="modal-content">
								<div className="modal-header">
									<h5 className="modal-title">Example Modal</h5>
									<button type="button" className="btn-close" aria-label="Close" onClick={() => setOpen(false)} />
								</div>
								<div className="modal-body">
									<p>This is a simple modal popup example.</p>
								</div>
								<div className="modal-footer">
									<button type="button" className="btn btn-secondary" onClick={() => setOpen(false)}>
										Close
									</button>
									<button type="button" className="btn btn-primary" onClick={() => setOpen(false)}>
										Okay
									</button>
								</div>
							</div>
						</div>
					</div>
					<div className="modal-backdrop show" onClick={() => setOpen(false)} />
				</>
			)}
		</div>
	);
}

