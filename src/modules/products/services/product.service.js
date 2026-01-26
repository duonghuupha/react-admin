const mockProducts = Array.from({ length: 200 }).map((_, i) => {
    const stock = Math.floor(Math.random() * 100); // 0 - 99

    return {
        id: i + 1,
        title_product: `Sản phẩm ${i + 1}`,
        price_product: 10000 + i * 500,
        stock_product: stock,
        status_product: stock === 0 ? 'Hết hàng' : 'Còn hàng',
    };
});


export function fetchProducts({page, pageSize, keyword}) {
    return new Promise ((resolve) => {
        setTimeout(() => {
            let data = mockProducts;

            if(keyword){
                data = data.filter(p => 
                    p.title_product.toLowerCase().includes(keyword.toLowerCase())
                );
            }

            const total = data.length;
            const start = (page - 1) * pageSize;
            const end = start + pageSize;

            resolve({
                data: data.slice(start, end),
                total,
            });
        }, 300);
    });
}