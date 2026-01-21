const sidebarMenu = [
	{
		key: 'dashboard',
		title: 'Dashboard',
		icon: 'bi-speedometer2',
		roles: ["ADMIN"],
		path: '/dashboard'
	},
	{
		key: 'users',
		title: 'User Management',
		icon: 'bi-people',	
		roles: ["ADMIN"],
		children: [
			{ key: 'user-list', title: 'Users', path: '/users', roles: ["ADMIN", "manager"]},
			{ key: 'roles', title: 'Roles', path: '/roles', roles: ["ADMIN"]}
		]
	},
	{
		key: 'settings',
		title: 'Settings',
		icon: 'bi-gear',
		roles: ["ADMIN"],
		children: [
			{ key: 'general', title: 'General', roles: ["ADMIN"] },
			{ key: 'security', title: 'Security', roles: ["ADMIN"] }
		]
	}
]

export default sidebarMenu
