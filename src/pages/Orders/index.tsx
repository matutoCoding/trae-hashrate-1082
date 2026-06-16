import { useState } from "react";
import {
  ShoppingCart,
  TrendingUp,
  Users,
  DollarSign,
  Plus,
  ChevronRight,
  Calendar,
  Filter,
  Search,
  Phone,
  MapPin,
  Package,
  Clock,
  CheckCircle,
  Truck,
  XCircle,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import StatCard from "../../components/ui/StatCard";
import { mockSalesOrders, mockCustomers, mockSalesTrend } from "../../data/mockData";
import { cn } from "../../lib/utils";

const orderStatusConfig: Record<
  string,
  { label: string; color: string; icon: any }
> = {
  pending: {
    label: "待确认",
    color: "bg-amber-100 text-amber-700",
    icon: Clock,
  },
  confirmed: {
    label: "已确认",
    color: "bg-blue-100 text-blue-700",
    icon: CheckCircle,
  },
  processing: {
    label: "处理中",
    color: "bg-purple-100 text-purple-700",
    icon: Package,
  },
  shipped: {
    label: "已发货",
    color: "bg-indigo-100 text-indigo-700",
    icon: Truck,
  },
  delivered: {
    label: "已送达",
    color: "bg-green-100 text-green-700",
    icon: CheckCircle,
  },
  cancelled: {
    label: "已取消",
    color: "bg-red-100 text-red-700",
    icon: XCircle,
  },
};

export default function Orders() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filteredOrders = mockSalesOrders.filter((order) => {
    const matchesSearch =
      order.orderNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalSales = mockSalesOrders.reduce(
    (sum, o) => sum + o.totalAmount,
    0
  );

  const todayOrders = mockSalesOrders.filter(
    (o) => o.orderDate === "2024-01-15"
  ).length;

  const totalCustomers = mockCustomers.length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="本月销售额"
          value={(totalSales / 10000).toFixed(1)}
          unit="万元"
          icon={DollarSign}
          trend="up"
          trendValue="较上月 +12.5%"
          color="primary"
        />
        <StatCard
          title="订单数量"
          value={mockSalesOrders.length}
          unit="单"
          icon={ShoppingCart}
          trend="up"
          trendValue="较上月 +8%"
          color="success"
        />
        <StatCard
          title="客户数量"
          value={totalCustomers}
          unit="家"
          icon={Users}
          trend="up"
          trendValue="本月新增 5 家"
          color="warning"
        />
        <StatCard
          title="订单完成率"
          value="95"
          unit="%"
          icon={TrendingUp}
          trend="up"
          trendValue="较上月 +2%"
          color="info"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="section-title mb-0">销售趋势</h3>
            <div className="flex gap-2">
              <button className="px-3 py-1.5 text-sm bg-sauce-700 text-white rounded-lg">
                月度
              </button>
              <button className="px-3 py-1.5 text-sm bg-cream-100 text-sauce-600 rounded-lg hover:bg-cream-200 transition-colors">
                季度
              </button>
              <button className="px-3 py-1.5 text-sm bg-cream-100 text-sauce-600 rounded-lg hover:bg-cream-200 transition-colors">
                年度
              </button>
            </div>
          </div>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockSalesTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EDE2CF" />
                <XAxis
                  dataKey="month"
                  stroke="#8B4513"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="#8B4513"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `${value}万`}
                />
                <Tooltip
                  formatter={(value: number) => [`${value}万元`, "销售额"]}
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #EDE2CF",
                    borderRadius: "8px",
                    boxShadow: "0 2px 8px rgba(139,69,19,0.1)",
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="sales"
                  stroke="#8B4513"
                  strokeWidth={3}
                  dot={{ fill: "#8B4513", strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, fill: "#8B4513" }}
                  name="销售额"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="section-title mb-0">优质客户</h3>
            <button className="text-sm text-sauce-600 hover:text-sauce-800 flex items-center gap-1 font-medium">
              全部
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-4">
            {mockCustomers.slice(0, 5).map((customer, index) => (
              <div
                key={customer.id}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-cream-50 transition-colors cursor-pointer"
              >
                <div
                  className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center font-serif font-bold text-white",
                    index === 0
                      ? "bg-gradient-to-br from-amber-400 to-amber-600"
                      : index === 1
                      ? "bg-gradient-to-br from-gray-300 to-gray-500"
                      : index === 2
                      ? "bg-gradient-to-br from-amber-600 to-amber-800"
                      : "bg-cream-300"
                  )}
                >
                  {index + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sauce-800 truncate">
                    {customer.name}
                  </p>
                  <p className="text-xs text-sauce-500 flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {customer.address}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-serif font-bold text-sauce-700">
                    {customer.totalOrders} 单
                  </p>
                  <p className="text-xs text-sauce-500">累计订单</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="section-title mb-0">销售订单</h3>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-sauce-400" />
              <input
                type="text"
                placeholder="搜索订单号/客户名..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-9 w-56 text-sm"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input-field text-sm"
            >
              <option value="all">全部状态</option>
              <option value="pending">待确认</option>
              <option value="confirmed">已确认</option>
              <option value="processing">处理中</option>
              <option value="shipped">已发货</option>
              <option value="delivered">已送达</option>
              <option value="cancelled">已取消</option>
            </select>
            <button className="btn-secondary flex items-center gap-2 text-sm">
              <Filter className="w-4 h-4" />
              筛选
            </button>
            <button className="btn-primary flex items-center gap-2">
              <Plus className="w-4 h-4" />
              新建订单
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-cream-200">
                <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                  订单号
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                  客户名称
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                  产品
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                  数量
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                  金额
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                  下单日期
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                  状态
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                  操作
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => {
                const statusConfig = orderStatusConfig[order.status];
                const StatusIcon = statusConfig?.icon || Package;
                return (
                  <tr
                    key={order.id}
                    className="border-b border-cream-100 hover:bg-cream-50 transition-colors"
                  >
                    <td className="py-4 px-4">
                      <span className="font-medium text-sauce-800">
                        {order.orderNo}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div>
                        <p className="font-medium text-sauce-800">
                          {order.customerName}
                        </p>
                        <p className="text-xs text-sauce-500 flex items-center gap-1 mt-0.5">
                          <Phone className="w-3 h-3" />
                          {order.customerPhone}
                        </p>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-sauce-700">
                      {order.items.length > 1
                        ? `${order.items[0].productName} 等${order.items.length}种`
                        : order.items[0].productName}
                    </td>
                    <td className="py-4 px-4 text-sauce-700">
                      {order.items.reduce(
                        (sum, p) => sum + p.quantity,
                        0
                      )}{" "}
                      件
                    </td>
                    <td className="py-4 px-4">
                      <span className="font-serif font-bold text-sauce-800">
                        ¥{order.totalAmount.toLocaleString()}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-sauce-700">
                      {order.orderDate}
                    </td>
                    <td className="py-4 px-4">
                      <span
                        className={cn(
                          "badge flex items-center gap-1 w-fit",
                          statusConfig?.color
                        )}
                      >
                        <StatusIcon className="w-3.5 h-3.5" />
                        {statusConfig?.label}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <button className="text-sauce-600 hover:text-sauce-800 flex items-center gap-1 text-sm font-medium">
                        详情
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between mt-4 pt-4 border-t border-cream-100">
          <p className="text-sm text-sauce-500">
            共 {filteredOrders.length} 条订单
          </p>
          <div className="flex gap-1">
            <button className="px-3 py-1.5 text-sm bg-cream-100 text-sauce-600 rounded-lg hover:bg-cream-200 transition-colors">
              上一页
            </button>
            <button className="px-3 py-1.5 text-sm bg-sauce-700 text-white rounded-lg">
              1
            </button>
            <button className="px-3 py-1.5 text-sm bg-cream-100 text-sauce-600 rounded-lg hover:bg-cream-200 transition-colors">
              2
            </button>
            <button className="px-3 py-1.5 text-sm bg-cream-100 text-sauce-600 rounded-lg hover:bg-cream-200 transition-colors">
              3
            </button>
            <button className="px-3 py-1.5 text-sm bg-cream-100 text-sauce-600 rounded-lg hover:bg-cream-200 transition-colors">
              下一页
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
