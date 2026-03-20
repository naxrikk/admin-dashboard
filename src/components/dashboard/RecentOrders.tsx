import { recentOrders } from "@/data";

const statusColor: Record<string, string> = {
  Completed: "bg-green-100 text-green-700",
  Pending: "bg-yellow-100 text-yellow-700",
  Processing: "bg-blue-100 text-blue-700",
  Cancelled: "bg-red-100 text-red-700",
};

export default function RecentOrders() {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-800">Recent Orders</h3>
          <p className="text-sm text-gray-500">Latest 5 transactions</p>
        </div>
        <button className="text-sm text-blue-600 hover:underline font-medium">
          View all
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left text-xs font-medium text-gray-400 pb-3">Order ID</th>
              <th className="text-left text-xs font-medium text-gray-400 pb-3">Customer</th>
              <th className="text-left text-xs font-medium text-gray-400 pb-3">Product</th>
              <th className="text-left text-xs font-medium text-gray-400 pb-3">Amount</th>
              <th className="text-left text-xs font-medium text-gray-400 pb-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {recentOrders.map((order) => (
              <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                <td className="py-3 text-sm font-medium text-gray-800">{order.id}</td>
                <td className="py-3 text-sm text-gray-600">{order.customer}</td>
                <td className="py-3 text-sm text-gray-600">{order.product}</td>
                <td className="py-3 text-sm font-medium text-gray-800">{order.amount}</td>
                <td className="py-3">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColor[order.status]}`}>
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}