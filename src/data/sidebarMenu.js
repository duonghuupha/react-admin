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
		roles: ["admin"],
		children: [
			{ key: 'user-list', title: 'Users', path: '/users', roles: ["admin", "manager"]},
			{ key: 'roles', title: 'Roles', path: '/roles', roles: ["admin"]}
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
