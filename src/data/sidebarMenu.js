const sidebarMenu = [
	{
		key: 'dashboard',
		title: 'Dashboard',
		icon: 'bi-speedometer2',
		children: [
			{ key: 'overview', title: 'Overview', path: '/dashboard' },
			{ key: 'analytics', title: 'Analytics' }
		]
	},
	{
		key: 'users',
		title: 'User Management',
		icon: 'bi-people',
		children: [
			{ key: 'user-list', title: 'Users', path: '/users' },
			{ key: 'roles', title: 'Roles', path: '/roles' }
		]
	},
	{
		key: 'settings',
		title: 'Settings',
		icon: 'bi-gear',
		children: [
			{ key: 'general', title: 'General' },
			{ key: 'security', title: 'Security' }
		]
	}
]

export default sidebarMenu
