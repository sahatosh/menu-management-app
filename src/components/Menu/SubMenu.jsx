import { useEffect, useState } from 'react';
import { subMenus as subMenusApi } from '../../services/api';

export default function SubMenu() {
	/**
	 * Interviewer note:
	 * - Mirrors SingleMenu structure to show reusability — same CRUD shape,
	 *   different resource. We can abstract even further if needed.
	 * - Parent is fixed to "More" as per requirements; that could be made
	 *   configurable via props to reuse in other contexts.
	 */
	const [items, setItems] = useState([]);
	const [loading, setLoading] = useState(false);
	const [newName, setNewName] = useState('');
	const [editingId, setEditingId] = useState(null);
	const [editingName, setEditingName] = useState('');

	useEffect(() => {
		let isActive = true;
		const fetchData = async () => {
			setLoading(true);
			try {
				// READ: GET /subMenus — initial load
				const data = await subMenusApi.getAll();
				if (isActive) setItems(data);
			} finally {
				if (isActive) setLoading(false);
			}
		};
		fetchData();
		return () => {
			isActive = false;
		};
	}, []);

	const handleAdd = async (e) => {
		e.preventDefault();
		const name = newName.trim();
		if (!name) return;
		setLoading(true);
		try {
			// CREATE: POST /subMenus — link to parent 'More'
			const created = await subMenusApi.add({ parentMenu: 'More', name });
			setItems((prev) => [...prev, created]);
			setNewName('');
		} finally {
			setLoading(false);
		}
	};

	const startEdit = (item) => {
		setEditingId(item.id);
		setEditingName(item.name);
	};

	const cancelEdit = () => {
		setEditingId(null);
		setEditingName('');
	};

	const saveEdit = async (id) => {
		const name = editingName.trim();
		if (!name) return;
		const original = items.find((i) => i.id === id);
		if (!original) return;
		setLoading(true);
		try {
			// UPDATE: PUT /subMenus/:id — persist name change
			const updated = await subMenusApi.update(id, { ...original, name });
			setItems((prev) => prev.map((i) => (i.id === id ? updated : i)));
			cancelEdit();
		} finally {
			setLoading(false);
		}
	};

	const handleDelete = async (id) => {
		setLoading(true);
		try {
			// DELETE: DELETE /subMenus/:id — remove item locally after server success
			await subMenusApi.delete(id);
			setItems((prev) => prev.filter((i) => i.id !== id));
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="container py-3">
			<h5 className="mb-3">Sub Menus (Parent: More)</h5>

			<form className="row g-2 align-items-center mb-3" onSubmit={handleAdd}>
				<div className="col-auto">
					<input
						type="text"
						className="form-control"
						placeholder="New submenu name"
						value={newName}
						onChange={(e) => setNewName(e.target.value)}
						disabled={loading}
					/>
				</div>
				<div className="col-auto">
					<button type="submit" className="btn btn-primary" disabled={loading}>
						Add
					</button>
				</div>
			</form>

			{items.length === 0 ? (
				<div className="text-muted">{loading ? 'Loading...' : 'No sub menus.'}</div>
			) : (
				<ul className="list-group">
					{items.map((item) => (
						<li key={item.id} className="list-group-item d-flex justify-content-between align-items-center">
							<div className="me-3 w-100">
								<div className="d-flex align-items-center justify-content-between">
									<div className="me-3" style={{ flex: 1 }}>
										{editingId === item.id ? (
											<input
												type="text"
												className="form-control"
												value={editingName}
												onChange={(e) => setEditingName(e.target.value)}
												disabled={loading}
											/>
										) : (
											<span>{item.name}</span>
										)}
									</div>
									<span className="badge text-bg-secondary">Parent: {item.parentMenu ?? 'More'}</span>
								</div>
							</div>
							<div className="ms-3">
								{editingId === item.id ? (
									<div className="btn-group">
										<button className="btn btn-sm btn-success" onClick={() => saveEdit(item.id)} disabled={loading}>
											Save
										</button>
										<button className="btn btn-sm btn-secondary" onClick={cancelEdit} disabled={loading}>
											Cancel
										</button>
									</div>
								) : (
									<div className="btn-group">
										<button className="btn btn-sm btn-outline-primary" onClick={() => startEdit(item)} disabled={loading}>
											Edit
										</button>
										<button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(item.id)} disabled={loading}>
											Delete
										</button>
									</div>
								)}
							</div>
						</li>
					))}
				</ul>
			)}
		</div>
	);
}

