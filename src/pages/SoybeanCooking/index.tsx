import { useState } from "react";
import {
  Droplets,
  Thermometer,
  Clock,
  Plus,
  Play,
  CheckCircle,
  AlertCircle,
  ChevronRight,
  Flame,
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import StatCard from "../../components/ui/StatCard";
import { mockSoybeanCookingRecords, mockBatches } from "../../data/mockData";
import { cn } from "../../lib/utils";

const temperatureData = [
  { time: "0分", temp: 25 },
  { time: "5分", temp: 60 },
  { time: "10分", temp: 90 },
  { time: "15分", temp: 110 },
  { time: "20分", temp: 121 },
  { time: "25分", temp: 121 },
  { time: "30分", temp: 121 },
  { time: "35分", temp: 100 },
  { time: "40分", temp: 70 },
];

export default function SoybeanCooking() {
  const [activeTab, setActiveTab] = useState<"all" | "soaking" | "cooking" | "completed">("all");

  const filteredRecords = mockSoybeanCookingRecords.filter((record) => {
    if (activeTab === "all") return true;
    return record.status === activeTab;
  });

  const soakingBatch = mockBatches.find((b) => b.status === "soaking");

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      pending: "badge badge-info",
      soaking: "badge badge-warning",
      cooking: "badge badge-warning",
      completed: "badge badge-success",
    };
    const labels: Record<string, string> = {
      pending: "待处理",
      soaking: "浸泡中",
      cooking: "蒸煮中",
      completed: "已完成",
    };
    return (
      <span className={styles[status] || "badge"}>
        {labels[status] || status}
      </span>
    );
  };

  const tabs = [
    { key: "all", label: "全部" },
    { key: "soaking", label: "浸泡中" },
    { key: "cooking", label: "蒸煮中" },
    { key: "completed", label: "已完成" },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="今日黄豆用量"
          value="2,200"
          unit="公斤"
          icon={Droplets}
          trend="up"
          trendValue="较昨日 +12%"
          color="primary"
        />
        <StatCard
          title="蒸煮批次"
          value="3"
          unit="批"
          icon={Flame}
          trend="stable"
          trendValue="与昨日持平"
          color="warning"
        />
        <StatCard
          title="浸泡中批次"
          value="1"
          unit="批"
          icon={Clock}
          color="info"
        />
        <StatCard
          title="完成率"
          value="60"
          unit="%"
          icon={CheckCircle}
          trend="up"
          trendValue="较昨日 +5%"
          color="success"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="section-title mb-0">当前浸泡进度</h3>
            <button className="btn-ghost text-sm flex items-center gap-1">
              <Plus className="w-4 h-4" />
              新建批次
            </button>
          </div>

          {soakingBatch ? (
            <div className="bg-gradient-to-r from-cream-50 to-sauce-50 rounded-xl p-6 border border-cream-200">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-sauce-500">生产批次</p>
                  <p className="font-serif text-lg font-semibold text-sauce-800">
                    {soakingBatch.batchNo}
                  </p>
                </div>
                <span className="badge badge-warning flex items-center gap-1">
                  <Clock className="w-3 h-3 animate-pulse" />
                  浸泡中
                </span>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center">
                  <p className="text-xs text-sauce-500 mb-1">黄豆重量</p>
                  <p className="font-serif text-xl font-bold text-sauce-700">
                    {soakingBatch.soybeanWeight}
                    <span className="text-sm font-normal ml-1">kg</span>
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-sauce-500 mb-1">用水量</p>
                  <p className="font-serif text-xl font-bold text-sauce-700">
                    4,400
                    <span className="text-sm font-normal ml-1">L</span>
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-sauce-500 mb-1">已浸泡</p>
                  <p className="font-serif text-xl font-bold text-sauce-700">
                    8
                    <span className="text-sm font-normal ml-1">小时</span>
                  </p>
                </div>
              </div>

              <div className="mb-2">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-sauce-500">浸泡进度</span>
                  <span className="font-medium text-sauce-700">8 / 12 小时</span>
                </div>
                <div className="h-3 bg-cream-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-sauce-500 to-sauce-700 rounded-full transition-all duration-1000"
                    style={{ width: "66.7%" }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between mt-4 pt-4 border-t border-cream-200">
                <div className="text-sm">
                  <span className="text-sauce-500">预计完成时间：</span>
                  <span className="font-medium text-sauce-700">今天 16:00</span>
                </div>
                <button className="btn-primary flex items-center gap-2">
                  <Play className="w-4 h-4" />
                  开始蒸煮
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-sauce-400">
              <Droplets className="w-16 h-16 mx-auto mb-4 opacity-30" />
              <p>暂无进行中的浸泡批次</p>
            </div>
          )}
        </div>

        <div className="card">
          <h3 className="section-title">蒸煮温度曲线</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={temperatureData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EDE2CF" />
                <XAxis dataKey="time" stroke="#8B4513" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#8B4513" fontSize={11} tickLine={false} axisLine={false} unit="°C" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #EDE2CF",
                    borderRadius: "8px",
                    boxShadow: "0 2px 8px rgba(139,69,19,0.1)",
                  }}
                  labelStyle={{ color: "#4A230B", fontWeight: "bold" }}
                />
                <Line
                  type="monotone"
                  dataKey="temp"
                  stroke="#8B4513"
                  strokeWidth={2.5}
                  dot={{ fill: "#D4A574", r: 4 }}
                  activeDot={{ r: 6, fill: "#8B4513" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-cream-100">
            <div className="text-center">
              <p className="text-xs text-sauce-500 mb-1">最高温度</p>
              <p className="font-serif text-lg font-bold text-sauce-700">121°C</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-sauce-500 mb-1">蒸煮时长</p>
              <p className="font-serif text-lg font-bold text-sauce-700">30分钟</p>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <h3 className="section-title mb-0">蒸煮记录</h3>
            <div className="flex gap-2">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key as typeof activeTab)}
                  className={cn(
                    "px-3 py-1.5 rounded-lg text-sm font-medium transition-colors",
                    activeTab === tab.key
                      ? "bg-sauce-700 text-white"
                      : "bg-cream-100 text-sauce-600 hover:bg-cream-200"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <input
                type="text"
                placeholder="搜索批次号..."
                className="input-field pl-9 w-60"
              />
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cream-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <button className="btn-primary flex items-center gap-2">
              <Plus className="w-4 h-4" />
              新建记录
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-cream-200">
                <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                  批次号
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                  黄豆重量
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                  浸泡时间
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                  蒸煮温度
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                  蒸煮时长
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                  操作人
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
              {filteredRecords.map((record) => (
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
                    {record.soakWaterAmount / 2} kg
                  </td>
                  <td className="py-4 px-4 text-sauce-700">
                    {record.soakHours} 小时
                  </td>
                  <td className="py-4 px-4 text-sauce-700">
                    {record.cookTemperature ? `${record.cookTemperature}°C` : "-"}
                  </td>
                  <td className="py-4 px-4 text-sauce-700">
                    {record.cookMinutes ? `${record.cookMinutes}分钟` : "-"}
                  </td>
                  <td className="py-4 px-4 text-sauce-700">{record.operator}</td>
                  <td className="py-4 px-4">{getStatusBadge(record.status)}</td>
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

        {filteredRecords.length === 0 && (
          <div className="text-center py-12 text-sauce-400">
            <AlertCircle className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>暂无相关记录</p>
          </div>
        )}
      </div>
    </div>
  );
}
