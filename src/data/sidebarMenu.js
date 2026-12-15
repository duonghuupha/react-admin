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
                key: "cate-global",
                title: "Dùng chung",
                path: "/cate-global",
                permission: "products.view"
            },
            {
                key: "cate-product",
                title: "Sản phẩm",
                path: "/cate-product",
                permission: "products.view"
            },
            {
                key: "pet-breeds",
                title: "Giống thú cưng",
                path: "/cate-pet",
                permission: "products.view"
            },
            {
                key: "cate_service",
                title: "Dịch vụ",
                path: "/cate-service",
                permission: "products.view"
            },
            {
                key: "cate-supplier",
                title: "Nhà cung cấp",
                path: "/cate-supplier",
                permission: "products.view"
            }
        ]
    },
    {
        key: "customer",
        title: "Khách hàng",
        icon: "bi-file-person-fill",
        permission: "customer.view",
        path: "/customer"
    },
    {
        key: "imports",
        title: "Nhập kho",
        icon: "bi-arrow-down-circle-fill",
        permission: "import",
        path: "/imports"
    },
    {
        key: "sellers",
        title: "Bán hàng",
        icon: "bi-shop-window",
        permission: "seller",
        path: "/sellers"
    },
    {
        key: "revenue",
        title: "Thu - Chi",
        icon: "bi-credit-card-2-back-fill",
        permission: "revenue",
        children: [
            {
                key: "receipts",
                title: "Thu",
                path: "/receipts",
                permission: "revenue"
            },
            {
                key: "expenses",
                title: "Chi",
                path: "/expenses",
                permission: "revenue"
            }
        ]
    },
    {
        key: "examination",
        title: "Khám bệnh",
        icon: "bi-arrow-through-heart-fill",
        permission: "examination",
        path: "/examination"
    },
    {
        key: "report",
        title: "Báo cáo",
        icon: "bi-bar-chart-line-fill",
        permission: "report",
        children: [
            {
                key: "report-seller",
                title: "Bán hàng",
                path: "/report-seller",
                permission: "report.seller"
            },
            {
                key: "report-receipt",
                title: "Thu",
                path: "/report-receipt",
                permission: "report.expenditure"
            },
            {
                key: "report-expenditure",
                title: "Chi",
                path: "/report-expenditure",
                permission: "report.expenditure"
            }
        ]
    },
    {
        key: "users",
        title: "Quản lý người dùng",
        icon: "bi-person-gear",
        permission: "users",
        path: "/users"
    },
];

export default sidebarMenu;
