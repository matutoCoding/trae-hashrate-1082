import { useState } from "react";
import {
  Package,
  FlaskConical,
  Plus,
  ChevronRight,
  Droplets,
  TrendingUp,
  BarChart3,
  Boxes,
  Filter,
  Search,
} from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";
import StatCard from "../../components/ui/StatCard";
import { mockBottlingRecords, mockInventory } from "../../data/mockData";
import { cn } from "../../lib/utils";

const productDistribution = [
  { name: "特级生抽", value: 35, color: "#8B4513" },
  { name: "一级生抽", value: 25, color: "#A0522D" },
  { name: "老抽", value: 20, color: "#5C3317" },
  { name: "鲜味汁", value: 12, color: "#D4A574" },
  { name: "其他", value: 8, color: "#EAD2AE" },
];

const bottlingProgress = [
  { name: "调配", percent: 100, status: "completed" },
  { name: "灭菌", percent: 100, status: "completed" },
  { name: "灌装", percent: 65, status: "in_progress" },
  { name: "贴标", percent: 30, status: "pending" },
  { name: "装箱", percent: 0, status: "pending" },
];

export default function Bottling() {
  const [searchTerm, setSearchTerm] = useState("");

  const getProductTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      light_soy: "生抽",
      dark_soy: "老抽",
    };
    return labels[type] || type;
  };

  const getProductTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      light_soy: "bg-amber-100 text-amber-700",
      dark_soy: "bg-sauce-100 text-sauce-700",
    };
    return colors[type] || "bg-gray-100 text-gray-700";
  };

  const getBottleSizeLabel = (size: string) => {
    const labels: Record<string, string> = {
      "150ml": "150ml",
      "500ml": "500ml",
      "1L": "1L",
      "1.9L": "1.9L",
      "5L": "5L",
    };
    return labels[size] || size;
  };

  const totalBottles = mockBottlingRecords.reduce(
    (sum, r) => sum + r.bottleCount,
    0
  );

  const totalVolume = mockInventory.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="今日灌装量"
          value="12,000"
          unit="瓶"
          icon={Package}
          color="primary"
        />
        <StatCard
          title="成品库存"
          value={(totalVolume / 1000).toFixed(1)}
          unit="万瓶"
          icon={Boxes}
          trend="up"
          trendValue="较昨日 +5%"
          color="success"
        />
        <StatCard
          title="产品种类"
          value="12"
          unit="种"
          icon={FlaskConical}
          color="warning"
        />
        <StatCard
          title="灌装合格率"
          value="99.8"
          unit="%"
          icon={TrendingUp}
          trend="up"
          trendValue="较上月 +0.3%"
          color="info"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="section-title mb-0">当前灌装进度</h3>
            <span className="badge badge-warning">进行中 · 批次G2024001</span>
          </div>

          <div className="space-y-4">
            {bottlingProgress.map((step, index) => (
              <div key={step.name} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold",
                        step.status === "completed"
                          ? "bg-green-500 text-white"
                          : step.status === "in_progress"
                          ? "bg-sauce-600 text-white"
                          : "bg-cream-200 text-cream-400"
                      )}
                    >
                      {step.status === "completed" ? "✓" : index + 1}
                    </div>
                    <span
                      className={cn(
                        "font-medium",
                        step.status === "completed"
                          ? "text-sauce-700"
                          : step.status === "in_progress"
                          ? "text-sauce-800"
                          : "text-cream-400"
                      )}
                    >
                      {step.name}
                    </span>
                  </div>
                  <span
                    className={cn(
                      "text-sm font-medium",
                      step.status === "completed"
                        ? "text-green-600"
                        : step.status === "in_progress"
                        ? "text-sauce-600"
                        : "text-cream-400"
                    )}
                  >
                    {step.percent}%
                  </span>
                </div>
                <div className="h-2 bg-cream-100 rounded-full overflow-hidden ml-11">
                  <div
                    className={cn(
                      "h-full rounded-full transition-all duration-500",
                      step.status === "completed"
                        ? "bg-green-500"
                        : step.status === "in_progress"
                        ? "bg-sauce-600"
                        : "bg-cream-200"
                    )}
                    style={{ width: `${step.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-4 gap-4 pt-4 border-t border-cream-100">
            <div className="text-center">
              <p className="text-xs text-sauce-500">产品名称</p>
              <p className="font-medium text-sauce-800">特级生抽</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-sauce-500">规格</p>
              <p className="font-medium text-sauce-800">500ml</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-sauce-500">计划量</p>
              <p className="font-medium text-sauce-800">5,000瓶</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-sauce-500">已完成</p>
              <p className="font-serif font-bold text-sauce-700">3,250瓶</p>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="section-title">产品品类分布</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={productDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {productDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number) => [`${value}%`, "占比"]}
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #EDE2CF",
                    borderRadius: "8px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 text-sm">
            {productDistribution.slice(0, 4).map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-sauce-600 text-xs">{item.name}</span>
                <span className="text-sauce-800 font-medium text-xs ml-auto">
                  {item.value}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="section-title mb-0">成品库存</h3>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-sauce-400" />
              <input
                type="text"
                placeholder="搜索产品..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-9 w-48 text-sm"
              />
            </div>
            <button className="btn-secondary flex items-center gap-2 text-sm">
              <Filter className="w-4 h-4" />
              筛选
            </button>
            <button className="btn-primary flex items-center gap-2">
              <Plus className="w-4 h-4" />
              新建入库
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-cream-200">
                <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                  产品名称
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                  类型
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                  规格
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                  库存数量
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                  更新日期
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                  库位
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                  库存状态
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                  操作
                </th>
              </tr>
            </thead>
            <tbody>
              {mockInventory.map((item) => (
                <tr
                  key={item.id}
                  className="border-b border-cream-100 hover:bg-cream-50 transition-colors"
                >
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-cream-100 flex items-center justify-center">
                        <Droplets className="w-5 h-5 text-sauce-600" />
                      </div>
                      <span className="font-medium text-sauce-800">
                        {item.productName}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span
                      className={cn(
                        "badge",
                        getProductTypeColor(item.productType)
                      )}
                    >
                      {getProductTypeLabel(item.productType)}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-sauce-700">
                    {item.spec}
                  </td>
                  <td className="py-4 px-4">
                    <span className="font-serif font-bold text-sauce-800">
                      {item.quantity.toLocaleString()}
                    </span>
                    <span className="text-sauce-500 text-sm ml-1">{item.unit}</span>
                  </td>
                  <td className="py-4 px-4 text-sauce-700">
                    {item.lastUpdated}
                  </td>
                  <td className="py-4 px-4 text-sauce-700">{item.storageLocation}</td>
                  <td className="py-4 px-4">
                    <span
                      className={cn(
                        "badge",
                        item.quantity > 1000
                          ? "bg-green-100 text-green-700"
                          : item.quantity > 200
                          ? "bg-amber-100 text-amber-700"
                          : "bg-red-100 text-red-700"
                      )}
                    >
                      {item.quantity > 1000 ? "充足" : item.quantity > 200 ? "偏低" : "预警"}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <button className="text-sauce-600 hover:text-sauce-800 flex items-center gap-1 text-sm font-medium">
                      详情
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="section-title mb-0">灌装记录</h3>
          <button className="text-sm text-sauce-600 hover:text-sauce-800 flex items-center gap-1 font-medium">
            查看全部
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-cream-200">
                <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                  批次号
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                  产品名称
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                  产品批次号
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                  规格
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                  灌装数量
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                  质量等级
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                  灌装日期
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                  操作人
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                  状态
                </th>
              </tr>
            </thead>
            <tbody>
              {mockBottlingRecords.slice(0, 5).map((record) => (
                <tr
                  key={record.id}
                  className="border-b border-cream-100 hover:bg-cream-50 transition-colors"
                >
                  <td className="py-4 px-4">
                    <span className="font-medium text-sauce-800">
                      {record.batchNo}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-sauce-700">
                    {record.productName}
                  </td>
                  <td className="py-4 px-4 text-sauce-700 text-sm">
                    {record.batchNo_product}
                  </td>
                  <td className="py-4 px-4 text-sauce-700">
                    {record.volumePerBottle}ml
                  </td>
                  <td className="py-4 px-4">
                    <span className="font-serif font-bold text-sauce-700">
                      {record.bottleCount.toLocaleString()}
                    </span>
                    <span className="text-sauce-500 text-sm ml-1">瓶</span>
                  </td>
                  <td className="py-4 px-4">
                    <span
                      className={cn(
                        "badge",
                        record.qualityGrade === "premium"
                          ? "bg-amber-100 text-amber-700"
                          : record.qualityGrade === "grade1"
                          ? "bg-sauce-100 text-sauce-700"
                          : "bg-cream-200 text-cream-700"
                      )}
                    >
                      {record.qualityGrade === "premium"
                        ? "特级"
                        : record.qualityGrade === "grade1"
                        ? "一级"
                        : "二级"}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-sauce-700">
                    {record.bottlingDate}
                  </td>
                  <td className="py-4 px-4 text-sauce-700">{record.operator}</td>
                  <td className="py-4 px-4">
                    <span
                      className={cn(
                        "badge",
                        record.status === "completed" ||
                          record.status === "in_stock"
                          ? "bg-green-100 text-green-700"
                          : record.status === "bottling"
                          ? "bg-amber-100 text-amber-700"
                          : "bg-sauce-100 text-sauce-700"
                      )}
                    >
                      {record.status === "completed"
                        ? "已完成"
                        : record.status === "in_stock"
                        ? "已入库"
                        : record.status === "bottling"
                        ? "灌装中"
                        : "待灌装"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
