import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import AppRoutes from "./routes/AppRoutes.jsx";
import { AuthProvider } from "./auth/AuthContext.jsx";
import {ThemeProvider} from './context/ThemeContext.jsx';
import { ToastProvider } from "./context/ToastContext.jsx";

import './styles/global.css';
import './systems/toast/toast.css';
import './styles/pagination.css';
import './styles/modal.css';
import './styles/form.css';
import './styles/button.css';
import './styles/datatable.css';
import './styles/mobilecardlist.css';
// Bootstrap
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

createRoot(document.getElementById("root")).render(
	<StrictMode>
		<AuthProvider>
			<ToastProvider>
				<BrowserRouter>
					<ThemeProvider>
						<AppRoutes/>
					</ThemeProvider>
				</BrowserRouter>
			</ToastProvider>
		</AuthProvider>
	</StrictMode>,
);
