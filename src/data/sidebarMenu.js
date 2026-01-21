const sidebarMenu = [
	{
		key: 'dashboard',
		title: 'Bảng điều khiển',
		icon: 'bi-speedometer2',
		roles: ["ADMIN"],
		path: '/dashboard'
	},
	{
		key: 'category',
		title: 'Danh mục',
		icon: 'bi-card-list',	
		roles: ["ADMIN"],
		children: [
			{ key: 'cate-global', title: 'Dùng chung', path: '/cate_global', roles: ["ADMIN"]},
			{ key: 'cate-product', title: 'Sản phẩm', path: '/cate_product', roles: ["ADMIN"]}
		]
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
