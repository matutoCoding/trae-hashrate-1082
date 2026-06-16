import { useState } from "react";
import {
  FlaskConical,
  Droplets,
  Plus,
  ChevronRight,
  Beaker,
  BarChart3,
  Award,
  TrendingUp,
  Activity,
  Filter,
  Download,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import StatCard from "../../components/ui/StatCard";
import {
  mockOilExtractionRecords,
  mockPressingRecords,
} from "../../data/mockData";
import { cn } from "../../lib/utils";

const qualityChartData = [
  { name: "头油", score: 95, color: "#8B4513" },
  { name: "二油", score: 85, color: "#D4A574" },
  { name: "三油", score: 72, color: "#EAD2AE" },
];

const extractionProcess = [
  { step: 1, name: "静置澄清", time: "24小时", status: "completed" },
  { step: 2, name: "抽取头油", time: "4-6小时", status: "completed" },
  { step: 3, name: "加盐水浸泡", time: "12小时", status: "completed" },
  { step: 4, name: "抽取二油", time: "4-6小时", status: "in_progress" },
  { step: 5, name: "酱醪压榨", time: "8小时", status: "pending" },
  { step: 6, name: "淋油收集", time: "6小时", status: "pending" },
];

export default function OilExtraction() {
  const [activeTab, setActiveTab] = useState<"extraction" | "pressing">("extraction");

  const getOilTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      first: "头油",
      second: "二油",
      third: "三油",
    };
    return labels[type] || type;
  };

  const getOilTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      first: "bg-sauce-100 text-sauce-700",
      second: "bg-amber-100 text-amber-700",
      third: "bg-yellow-100 text-yellow-700",
    };
    return colors[type] || "bg-gray-100 text-gray-700";
  };

  const totalVolume = mockOilExtractionRecords.reduce(
    (sum, r) => sum + r.extractVolume,
    0
  );

  const avgQuality =
    mockOilExtractionRecords.reduce((sum, r) => sum + r.qualityScore, 0) /
    mockOilExtractionRecords.length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="总抽油量"
          value={totalVolume}
          unit="L"
          icon={Droplets}
          color="primary"
        />
        <StatCard
          title="头油产量"
          value="800"
          unit="L"
          icon={FlaskConical}
          trend="up"
          trendValue="较上批 +8%"
          color="success"
        />
        <StatCard
          title="平均品质"
          value={avgQuality.toFixed(1)}
          unit="分"
          icon={Award}
          trend="up"
          trendValue="较上月 +3.2"
          color="warning"
        />
        <StatCard
          title="出油率"
          value="45"
          unit="%"
          icon={TrendingUp}
          color="info"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="section-title mb-0">抽油流程进度</h3>
            <span className="badge badge-warning">进行中</span>
          </div>

          <div className="space-y-4">
            {extractionProcess.map((step, index) => (
              <div key={step.step} className="flex items-center gap-4">
                <div
                  className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-bold",
                    step.status === "completed"
                      ? "bg-green-500 text-white"
                      : step.status === "in_progress"
                      ? "bg-sauce-600 text-white animate-pulse"
                      : "bg-cream-200 text-cream-400"
                  )}
                >
                  {step.status === "completed" ? "✓" : step.step}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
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
                    <span className="text-sm text-sauce-400">{step.time}</span>
                  </div>
                  {index < extractionProcess.length - 1 && (
                    <div
                      className={cn(
                        "h-0.5 mt-1 rounded-full",
                        step.status === "completed"
                          ? "bg-green-400"
                          : "bg-cream-200"
                      )}
                    />
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-cream-100 flex items-center justify-between">
            <div className="text-sm text-sauce-500">
              当前进度：<span className="font-medium text-sauce-700">第4步 / 共6步</span>
            </div>
            <button className="btn-primary flex items-center gap-2">
              <Activity className="w-4 h-4" />
              查看详情
            </button>
          </div>
        </div>

        <div className="card">
          <h3 className="section-title">各油品质对比</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={qualityChartData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#EDE2CF" />
                <XAxis
                  type="number"
                  domain={[0, 100]}
                  stroke="#8B4513"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  stroke="#8B4513"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  width={50}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #EDE2CF",
                    borderRadius: "8px",
                    boxShadow: "0 2px 8px rgba(139,69,19,0.1)",
                  }}
                />
                <Bar dataKey="score" radius={[0, 6, 6, 0]}>
                  {qualityChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-cream-100">
            <div className="text-center">
              <p className="text-xs text-sauce-500">头油</p>
              <p className="font-serif font-bold text-sauce-700">95分</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-sauce-500">二油</p>
              <p className="font-serif font-bold text-sauce-700">85分</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-sauce-500">三油</p>
              <p className="font-serif font-bold text-sauce-700">72分</p>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <h3 className="section-title mb-0">抽油记录</h3>
            <div className="flex gap-2">
              <button
                onClick={() => setActiveTab("extraction")}
                className={cn(
                  "px-4 py-1.5 rounded-lg text-sm font-medium transition-colors",
                  activeTab === "extraction"
                    ? "bg-sauce-700 text-white"
                    : "bg-cream-100 text-sauce-600 hover:bg-cream-200"
                )}
              >
                抽油记录
              </button>
              <button
                onClick={() => setActiveTab("pressing")}
                className={cn(
                  "px-4 py-1.5 rounded-lg text-sm font-medium transition-colors",
                  activeTab === "pressing"
                    ? "bg-sauce-700 text-white"
                    : "bg-cream-100 text-sauce-600 hover:bg-cream-200"
                )}
              >
                压榨记录
              </button>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="btn-secondary flex items-center gap-2 text-sm">
              <Filter className="w-4 h-4" />
              筛选
            </button>
            <button className="btn-secondary flex items-center gap-2 text-sm">
              <Download className="w-4 h-4" />
              导出
            </button>
            <button className="btn-primary flex items-center gap-2">
              <Plus className="w-4 h-4" />
              新建记录
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          {activeTab === "extraction" ? (
            <table className="w-full">
              <thead>
                <tr className="border-b border-cream-200">
                  <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                    批次号
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                    油类
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                    抽取量
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                    品质评分
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                    氨基酸态氮
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                    盐度
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                    色级
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                    操作人
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                    操作
                  </th>
                </tr>
              </thead>
              <tbody>
                {mockOilExtractionRecords.map((record) => (
                  <tr
                    key={record.id}
                    className="border-b border-cream-100 hover:bg-cream-50 transition-colors"
                  >
                    <td className="py-4 px-4">
                      <span className="font-medium text-sauce-800">
                        {record.batchNo}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <span className={cn("badge", getOilTypeColor(record.oilType))}>
                        {getOilTypeLabel(record.oilType)}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-sauce-700 font-medium">
                      {record.extractVolume} L
                    </td>
                    <td className="py-4 px-4">
                      <span
                        className={cn(
                          "font-serif font-bold",
                          record.qualityScore >= 90
                            ? "text-green-600"
                            : record.qualityScore >= 80
                            ? "text-amber-600"
                            : "text-sauce-600"
                        )}
                      >
                        {record.qualityScore}分
                      </span>
                    </td>
                    <td className="py-4 px-4 text-sauce-700">
                      {record.aminoAcidNitrogen} g/100ml
                    </td>
                    <td className="py-4 px-4 text-sauce-700">
                      {record.saltContent}%
                    </td>
                    <td className="py-4 px-4">
                      <span className="badge badge-info">{record.colorGrade}</span>
                    </td>
                    <td className="py-4 px-4 text-sauce-700">{record.operator}</td>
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
          ) : (
            <table className="w-full">
              <thead>
                <tr className="border-b border-cream-200">
                  <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                    批次号
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                    酱醪重量
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                    出油量
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                    油糟重量
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                    出油率
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                    操作人
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                    操作
                  </th>
                </tr>
              </thead>
              <tbody>
                {mockPressingRecords.map((record) => (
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
                      {record.mashWeight} kg
                    </td>
                    <td className="py-4 px-4 font-medium text-sauce-700">
                      {record.oilOutput} L
                    </td>
                    <td className="py-4 px-4 text-sauce-700">
                      {record.dregsWeight} kg
                    </td>
                    <td className="py-4 px-4">
                      <span className="font-serif font-bold text-green-600">
                        {record.oilYield}%
                      </span>
                    </td>
                    <td className="py-4 px-4 text-sauce-700">{record.operator}</td>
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
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-sauce-100 flex items-center justify-center">
              <Beaker className="w-6 h-6 text-sauce-600" />
            </div>
            <div>
              <h4 className="font-medium text-sauce-800">理化指标</h4>
              <p className="text-xs text-sauce-500">质量检测数据</p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-sauce-500">氨基酸态氮</span>
              <span className="font-medium text-sauce-700">1.2 g/100ml</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-sauce-500">总酸</span>
              <span className="font-medium text-sauce-700">2.0 g/100ml</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-sauce-500">食盐</span>
              <span className="font-medium text-sauce-700">17.0 g/100ml</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-sauce-500">比重</span>
              <span className="font-medium text-sauce-700">1.20</span>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h4 className="font-medium text-sauce-800">产量统计</h4>
              <p className="text-xs text-sauce-500">本月数据</p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-sauce-500">头油产量</span>
              <span className="font-medium text-sauce-700">2,400 L</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-sauce-500">二油产量</span>
              <span className="font-medium text-sauce-700">1,800 L</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-sauce-500">三油产量</span>
              <span className="font-medium text-sauce-700">1,200 L</span>
            </div>
            <div className="flex justify-between text-sm pt-2 border-t border-cream-100">
              <span className="text-sauce-600 font-medium">总产量</span>
              <span className="font-serif font-bold text-sauce-800">5,400 L</span>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center">
              <Award className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <h4 className="font-medium text-sauce-800">品质等级</h4>
              <p className="text-xs text-sauce-500">按国标分级</p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-sauce-500">特级</span>
              <div className="flex items-center gap-2">
                <div className="w-24 h-2 bg-cream-200 rounded-full overflow-hidden">
                  <div className="h-full bg-sauce-600 rounded-full" style={{ width: "60%" }} />
                </div>
                <span className="text-sm font-medium text-sauce-700 w-10 text-right">60%</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-sauce-500">一级</span>
              <div className="flex items-center gap-2">
                <div className="w-24 h-2 bg-cream-200 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-500 rounded-full" style={{ width: "30%" }} />
                </div>
                <span className="text-sm font-medium text-sauce-700 w-10 text-right">30%</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-sauce-500">二级</span>
              <div className="flex items-center gap-2">
                <div className="w-24 h-2 bg-cream-200 rounded-full overflow-hidden">
                  <div className="h-full bg-yellow-500 rounded-full" style={{ width: "10%" }} />
                </div>
                <span className="text-sm font-medium text-sauce-700 w-10 text-right">10%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
