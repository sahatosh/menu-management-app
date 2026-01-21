import { useMemo, useState } from 'react';

const SAMPLE_ITEMS = [
	'Apple',
	'Banana',
	'Cherry',
	'Date',
	'Grape',
	'Kiwi',
	'Mango',
	'Orange',
	'Pineapple',
	'Strawberry',
];

export default function Autocomplete() {
	const [query, setQuery] = useState('');

	const filtered = useMemo(() => {
		const q = query.trim().toLowerCase();
		if (!q) return SAMPLE_ITEMS;
		return SAMPLE_ITEMS.filter((item) => item.toLowerCase().includes(q));
	}, [query]);

	return (
		<div className="container py-3">
			<h5 className="mb-3">Autocomplete</h5>
			<div className="mb-3">
				<input
					type="text"
					className="form-control"
					placeholder="Type to filter (e.g. 'ap')"
					value={query}
					onChange={(e) => setQuery(e.target.value)}
				/>
			</div>

			<ul className="list-group">
				{filtered.map((item) => (
					<li key={item} className="list-group-item">
						{item}
					</li>
				))}
				{filtered.length === 0 && <li className="list-group-item text-muted">No matches</li>}
			</ul>
		</div>
	);
}

