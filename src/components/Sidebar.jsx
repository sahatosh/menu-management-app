import { useState } from 'react';
import { NavLink } from 'react-router-dom';

export default function Sidebar() {
	const [moreOpen, setMoreOpen] = useState(true);

	return (
		<aside className="p-3 border-end bg-light" style={{ minWidth: '240px' }}>
			<div className="mb-4">
				<div className="fw-bold">Magnus</div>
				<div className="text-muted small">Guest User</div>
			</div>

			<nav className="nav flex-column">
				<NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : 'text-body-secondary'}`}>
					Home
				</NavLink>
				<NavLink to="/employee" className={({ isActive }) => `nav-link ${isActive ? 'active' : 'text-body-secondary'}`}>
					Employee
				</NavLink>

				<button type="button" className="btn btn-link text-decoration-none text-start px-0 mt-2" onClick={() => setMoreOpen((v) => !v)}>
					<span className="fw-semibold">More</span> {moreOpen ? '▾' : '▸'}
				</button>
				{moreOpen && (
					<div className="ms-3 d-flex flex-column gap-1">
						<NavLink to="/more/menu" className={({ isActive }) => `nav-link ${isActive ? 'active' : 'text-body-secondary'}`}>
							Menu
						</NavLink>
						<NavLink to="/more/autocomplete" className={({ isActive }) => `nav-link ${isActive ? 'active' : 'text-body-secondary'}`}>
							Autocomplete
						</NavLink>
						<NavLink to="/more/images" className={({ isActive }) => `nav-link ${isActive ? 'active' : 'text-body-secondary'}`}>
							Images
						</NavLink>
						<NavLink to="/more/slider" className={({ isActive }) => `nav-link ${isActive ? 'active' : 'text-body-secondary'}`}>
							Slider
						</NavLink>
						<NavLink to="/more/tooltips" className={({ isActive }) => `nav-link ${isActive ? 'active' : 'text-body-secondary'}`}>
							Tooltips
						</NavLink>
						<NavLink to="/more/popups" className={({ isActive }) => `nav-link ${isActive ? 'active' : 'text-body-secondary'}`}>
							Popups
						</NavLink>
					</div>
				)}
			</nav>
		</aside>
	);
}

