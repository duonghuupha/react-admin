const sidebarMenu = [
    {
        key: "dashboard",
        title: "Bảng điều khiển",
        icon: "bi-speedometer2",
        permission: "dashboard",
        path: "/dashboard"
    },

    {
        key: "category",
        title: "Danh mục",
        icon: "bi-card-list",
        children: [
            {
                key: "cate-product",
                title: "Sản phẩm",
                path: "/cate-product",
                permission: "products.view"
            },
            {
                key: "cate-user",
                title: "Người dùng",
                path: "/users",
                permission: "user.view"
            }
        ]
    }
];

export default sidebarMenu;
