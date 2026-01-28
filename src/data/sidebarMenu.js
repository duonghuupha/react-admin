const sidebarMenu = [
	{
		key: 'dashboard',
		title: 'Bảng điều khiển',
		icon: 'bi-speedometer2',
		roles: ["admin"],
		path: '/dashboard'
	},
	{
		key: 'category',
		title: 'Danh mục',
		icon: 'bi-card-list',	
		roles: ["admin"],
		children: [
			{ key: 'cate-global', title: 'Dùng chung', path: '/cate_global', roles: ["admin"]},
			{ key: 'cate-product', title: 'Sản phẩm', path: '/cate_product', roles: ["admin"]}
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
		roles: ["admin"],
		children: [
			{ key: 'general', title: 'General', roles: ["admin"] },
			{ key: 'security', title: 'Security', roles: ["admin"] }
		]
	}
]

export default sidebarMenu
