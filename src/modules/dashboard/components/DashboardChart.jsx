import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

const data = [
    { name: "T2", revenue: 12000000 },
    { name: "T3", revenue: 18000000 },
    { name: "T4", revenue: 15000000 },
    { name: "T5", revenue: 22000000 },
    { name: "T6", revenue: 26000000 },
    { name: "T7", revenue: 30000000 },
    { name: "CN", revenue: 28000000 },
];

function DashboardChart(){
    return (
        <div className="dashboard-box">
            <div className="dashboard-box-header">
                Danh thu tuần này
            </div>

            <div className="dashboard-box-body">
                <ResponsiveContainer width="100%" height="300">
                    <LineChart data={data}>
                        <CartesianGrid strokeDasharray="3 3"/>
                        <XAxis dataKey="name"/>
                        <YAxis tickFormatter={(v) => `${v/1_000_000}tr`}/>
                        <Tooltip formatter={(value) => `${value.toLocaleString()} đ`}/>
                        <Line
                            type="monotone"
                            dataKey="revenue"
                            stroke="#0d6efd"
                            strokeWidth={3}
                            dot={{r: 4}}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>

        </div>
    );
}

export default DashboardChart;