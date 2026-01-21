import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import AdminLayout  from "./layouts/AdminLayout";

import Dashboard from './pages/dashboard/Dashboard';
import Users from './pages/Users';
import Roles from './pages/Roles';
import Forbidden from './pages/Forbidden';

import RequireRole from './auth/RequireRole';

function App() {
	return (
		<Routes>
			{/* ADMIN LAYOUT */}
			<Route path="/" element={<AdminLayout />}>
				<Route index element={<Navigate to="/dashboard" replace />} />

				<Route
					path="dashboard"
					element={
						<RequireRole>
							<Dashboard />
						</RequireRole>
					}
				/>

				<Route
					path="users"
					element={
						<RequireRole>
							<Users />
						</RequireRole>
					}
				/>

				<Route
					path="roles"
					element={
						<RequireRole>
							<Roles />
						</RequireRole>
					}
				/>

				<Route path="403" element={<Forbidden />} />
			</Route>
		</Routes>
	);
}

export default App;
