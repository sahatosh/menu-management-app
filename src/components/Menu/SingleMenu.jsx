import { useEffect, useState } from 'react';
import { singleMenus as singleMenusApi } from '../../services/api';

export default function SingleMenu() {
	/**
	 * Interviewer note (state + data flow):
	 * - menus: source of truth for table rows
	 * - loading: disables inputs during network work to avoid duplicate actions
	 * - newName: controlled input for "add" form
	 * - editingId + editingName: minimal state to support inline edit UX
	 *
	 * The component owns only UI-specific state; persistence is delegated to
	 * the API layer. This separation makes the component easy to reuse and test.
	 */
	const [menus, setMenus] = useState([]);
	const [loading, setLoading] = useState(false);
	const [newName, setNewName] = useState('');
	const [editingId, setEditingId] = useState(null);
	const [editingName, setEditingName] = useState('');

	useEffect(() => {
		let isActive = true;
		const fetchMenus = async () => {
			setLoading(true);
			try {
				// READ: GET /singleMenus — fetch initial collection from JSON Server
				const data = await singleMenusApi.getAll();
				if (isActive) setMenus(data);
			} finally {
				if (isActive) setLoading(false);
			}
		};
		fetchMenus();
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
			// CREATE: POST /singleMenus — server assigns an id
			const created = await singleMenusApi.add({ name, status: 'Active' });
			setMenus((prev) => [...prev, created]);
			setNewName('');
		} finally {
			setLoading(false);
		}
	};

	const startEdit = (menu) => {
		setEditingId(menu.id);
		setEditingName(menu.name);
	};

	const cancelEdit = () => {
		setEditingId(null);
		setEditingName('');
	};

	const saveEdit = async (id) => {
		const name = editingName.trim();
		if (!name) return;
		const original = menus.find((m) => m.id === id);
		if (!original) return;
		setLoading(true);
		try {
			// UPDATE: PUT /singleMenus/:id — persist name change
			const updated = await singleMenusApi.update(id, { ...original, name });
			setMenus((prev) => prev.map((m) => (m.id === id ? updated : m)));
			cancelEdit();
		} finally {
			setLoading(false);
		}
	};

	const handleDelete = async (id) => {
		setLoading(true);
		try {
			// DELETE: DELETE /singleMenus/:id — remove row then refresh local state
			await singleMenusApi.delete(id);
			setMenus((prev) => prev.filter((m) => m.id !== id));
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="container py-3">
			<h5 className="mb-3">Single Menus</h5>

			<form className="row g-2 align-items-center mb-4" onSubmit={handleAdd}>
				<div className="col-auto">
					<input
						type="text"
						className="form-control"
						placeholder="New menu name"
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

			<div className="table-responsive">
				<table className="table table-striped align-middle">
					<thead>
						<tr>
							<th style={{ width: '60%' }}>Name</th>
							<th>Status</th>
							<th className="text-end">Actions</th>
						</tr>
					</thead>
					<tbody>
						{menus.length === 0 && (
							<tr>
								<td colSpan={3}>{loading ? 'Loading...' : 'No menus found.'}</td>
							</tr>
						)}
						{menus.map((menu) => (
							<tr key={menu.id}>
								<td>
									{editingId === menu.id ? (
										<input
											type="text"
											className="form-control"
											value={editingName}
											onChange={(e) => setEditingName(e.target.value)}
											disabled={loading}
										/>
									) : (
										menu.name
									)}
								</td>
								<td>{menu.status ?? 'Active'}</td>
								<td className="text-end">
									{editingId === menu.id ? (
										<div className="btn-group">
											<button
												className="btn btn-sm btn-success"
												onClick={() => saveEdit(menu.id)}
												disabled={loading}
											>
												Save
											</button>
											<button
												className="btn btn-sm btn-secondary"
												onClick={cancelEdit}
												disabled={loading}
											>
												Cancel
											</button>
										</div>
									) : (
										<div className="btn-group">
											<button
												className="btn btn-sm btn-outline-primary"
												onClick={() => startEdit(menu)}
												disabled={loading}
											>
												Edit
											</button>
											<button
												className="btn btn-sm btn-outline-danger"
												onClick={() => handleDelete(menu.id)}
												disabled={loading}
											>
												Delete
											</button>
										</div>
									)}
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	);
}

