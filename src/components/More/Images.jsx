import reactLogo from '../../assets/react.svg';
// Vite exposes the Vite logo at /vite.svg in public path; we can import it for consistency
import viteLogo from '/vite.svg';

export default function Images() {
	return (
		<div className="container py-3">
			<h5 className="mb-3">Images</h5>
			<div className="row g-3">
				<div className="col-12 col-sm-6 col-lg-4">
					<div className="card h-100 text-center">
						<div className="card-body">
							<img src={reactLogo} alt="React" width={96} height={96} />
							<h6 className="mt-3">React Logo</h6>
						</div>
					</div>
				</div>
				<div className="col-12 col-sm-6 col-lg-4">
					<div className="card h-100 text-center">
						<div className="card-body">
							<img src={viteLogo} alt="Vite" width={96} height={96} />
							<h6 className="mt-3">Vite Logo</h6>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

