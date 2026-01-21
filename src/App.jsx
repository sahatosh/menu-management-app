import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Autocomplete from './components/More/Autocomplete';
import Images from './components/More/Images';
import Slider from './components/More/Slider';
import Tooltips from './components/More/Tooltips';
import Popups from './components/More/Popups';
import Menu from './pages/Menu';
import Employee from './pages/Employee';
import './App.css';

export default function App() {
	return (
		<BrowserRouter>
			<div className="d-flex" style={{ minHeight: '100vh' }}>
				<Sidebar />
				<div className="flex-grow-1">
					<Header />
					<main className="p-3">
						<Routes>
							<Route path="/" element={<Dashboard />} />
							<Route path="/employee" element={<Employee />} />

							<Route path="/more/menu" element={<Menu />} />
							<Route path="/more/autocomplete" element={<Autocomplete />} />
							<Route path="/more/images" element={<Images />} />
							<Route path="/more/slider" element={<Slider />} />
							<Route path="/more/tooltips" element={<Tooltips />} />
							<Route path="/more/popups" element={<Popups />} />

							<Route path="*" element={<Navigate to="/" replace />} />
						</Routes>
					</main>
				</div>
			</div>
		</BrowserRouter>
	);
}
