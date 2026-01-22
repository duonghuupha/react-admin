const mockProducts = Array.from({ length: 200 }).map((_, i) => {
    const stock = Math.floor(Math.random() * 100); // 0 - 99

    return {
        id: i + 1,
        name: `Sản phẩm ${i + 1}`,
        price: 10000 + i * 500,
        stock,
        status: stock === 0 ? 'Hết hàng' : 'Còn hàng',
    };
});


export function fetchProducts({page, pageSize, keyword}) {
    return new Promise ((resolve) => {
        setTimeout(() => {
            let data = mockProducts;

            if(keyword){
                data = data.filter(p => 
                    p.name.toLowerCase().includes(keyword.toLowerCase())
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