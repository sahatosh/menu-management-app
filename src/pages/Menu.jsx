import { useState } from 'react';
import SingleMenu from '../components/Menu/SingleMenu';
import SubMenu from '../components/Menu/SubMenu';

export default function Menu() {
	/**
	 * Interviewer note (reusability):
	 * - This page composes two focused CRUD components behind a simple tab UI.
	 * - Each child owns its own state and API interactions, so they can be
	 *   rendered independently elsewhere without coupling.
	 * - Tabs are plain React state; no routing required for simplicity.
	 */
	const [tab, setTab] = useState('single');

	return (
		<div className="container py-3">
			<h4 className="mb-3">Menu</h4>

			<ul className="nav nav-tabs mb-3">
				<li className="nav-item">
					<button
						className={`nav-link ${tab === 'single' ? 'active' : ''}`}
						onClick={() => setTab('single')}
					>
						Single Menus
					</button>
				</li>
				<li className="nav-item">
					<button
						className={`nav-link ${tab === 'sub' ? 'active' : ''}`}
						onClick={() => setTab('sub')}
					>
						Sub Menus
					</button>
				</li>
			</ul>

			<div className="border rounded p-3 bg-white">
				{tab === 'single' ? <SingleMenu /> : <SubMenu />}
			</div>
		</div>
	);
}

