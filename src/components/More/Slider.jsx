import { useState } from 'react';

export default function Slider() {
	const [value, setValue] = useState(50);
	return (
		<div className="container py-3">
			<h5 className="mb-3">Slider</h5>
			<div className="mb-3">
				<input
					type="range"
					className="form-range"
					min="0"
					max="100"
					step="1"
					value={value}
					onChange={(e) => setValue(Number(e.target.value))}
				/>
			</div>
			<div>
				Current value: <strong>{value}</strong>
			</div>
		</div>
	);
}

