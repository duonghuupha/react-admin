const mockProducts = Array.from({length: 200}, (_, i) => ({
    id: i + 1,
    name: `Sản phẩm ${i + 1}`,
    price: 100000,
    stock: i % 15,
    status: i % 5 === 0 ? 'Hết hàng' : 'Còn hàng'
}));

export function fetchProducts({
    page = 1,
    pageSize = 10,
    keyword = ''
}) {
    return new Promise ((resolve) => {
        setTimeout(() => {
            let data = [...mockProducts];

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