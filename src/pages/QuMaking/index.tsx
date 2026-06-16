import { useState } from "react";
import {
  Beaker,
  Thermometer,
  Droplets,
  Clock,
  Plus,
  ChevronRight,
  Activity,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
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
import { mockQuMakingRecords, mockQuTemperatureData } from "../../data/mockData";
import { cn } from "../../lib/utils";

const quStages = [
  { key: "inoculation", label: "接种期", time: "0-6h", temp: "30°C" },
  { key: "germination", label: "发芽期", time: "6-18h", temp: "28-32°C" },
  { key: "mycelium", label: "菌丝生长期", time: "18-30h", temp: "30-34°C" },
  { key: "spore", label: "孢子形成期", time: "30-48h", temp: "28-30°C" },
  { key: "completed", label: "成曲", time: "48h+", temp: "25°C" },
];

export default function QuMaking() {
  const [selectedBatch, setSelectedBatch] = useState(mockQuMakingRecords[0]);

  const getStageColor = (stage: string) => {
    const colors: Record<string, string> = {
      inoculation: "bg-blue-100 text-blue-700",
      germination: "bg-green-100 text-green-700",
      mycelium: "bg-amber-100 text-amber-700",
      spore: "bg-purple-100 text-purple-700",
      completed: "bg-sauce-100 text-sauce-700",
    };
    return colors[stage] || "bg-gray-100 text-gray-700";
  };

  const getStageLabel = (stage: string) => {
    const labels: Record<string, string> = {
      inoculation: "接种期",
      germination: "发芽期",
      mycelium: "菌丝生长期",
      spore: "孢子形成期",
      completed: "已完成",
    };
    return labels[stage] || stage;
  };

  const currentStageIndex = quStages.findIndex((s) => s.key === selectedBatch.stage);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="在制曲批次"
          value="1"
          unit="批"
          icon={Beaker}
          color="primary"
        />
        <StatCard
          title="曲房温度"
          value="32"
          unit="°C"
          icon={Thermometer}
          trend="up"
          trendValue="较目标 +2°C"
          color="warning"
        />
        <StatCard
          title="曲房湿度"
          value="85"
          unit="%"
          icon={Droplets}
          trend="stable"
          trendValue="正常范围"
          color="info"
        />
        <StatCard
          title="已培养时间"
          value="36"
          unit="小时"
          icon={Clock}
          trend="up"
          trendValue="预计12小时后完成"
          color="success"
        />
      </div>

      <div className="card">
        <h3 className="section-title">制曲进度时间轴</h3>
        <div className="relative">
          <div className="absolute top-8 left-0 right-0 h-1 bg-cream-200 rounded-full" />
          <div
            className="absolute top-8 left-0 h-1 bg-gradient-to-r from-sauce-500 to-sauce-700 rounded-full transition-all duration-500"
            style={{ width: `${(currentStageIndex / (quStages.length - 1)) * 100}%` }}
          />
          <div className="flex justify-between relative pt-2">
            {quStages.map((stage, index) => {
              const isActive = index <= currentStageIndex;
              const isCurrent = index === currentStageIndex;
              return (
                <div key={stage.key} className="flex flex-col items-center">
                  <div
                    className={cn(
                      "w-12 h-12 rounded-full flex items-center justify-center mb-3 z-10 transition-all duration-300",
                      isActive
                        ? "bg-gradient-to-br from-sauce-500 to-sauce-700 text-white shadow-lg"
                        : "bg-cream-200 text-cream-400"
                    )}
                  >
                    {isActive ? (
                      <CheckCircle2 className="w-6 h-6" />
                    ) : (
                      <span className="text-lg font-bold">{index + 1}</span>
                    )}
                  </div>
                  <p
                    className={cn(
                      "text-sm font-medium",
                      isCurrent ? "text-sauce-700" : isActive ? "text-sauce-500" : "text-cream-400"
                    )}
                  >
                    {stage.label}
                  </p>
                  <p className="text-xs text-cream-400 mt-1">{stage.time}</p>
                  <p className="text-xs text-cream-500">{stage.temp}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="section-title mb-0">温湿度实时监控</h3>
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-sauce-600" />
                <span className="text-xs text-sauce-500">温度</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-blue-400" />
                <span className="text-xs text-sauce-500">湿度</span>
              </span>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockQuTemperatureData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EDE2CF" />
                <XAxis dataKey="time" stroke="#8B4513" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis
                  yAxisId="left"
                  stroke="#8B4513"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  unit="°C"
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  stroke="#60A5FA"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  unit="%"
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #EDE2CF",
                    borderRadius: "8px",
                    boxShadow: "0 2px 8px rgba(139,69,19,0.1)",
                  }}
                />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="temperature"
                  stroke="#8B4513"
                  strokeWidth={2.5}
                  dot={false}
                  name="温度"
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="humidity"
                  stroke="#60A5FA"
                  strokeWidth={2.5}
                  dot={false}
                  name="湿度"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h3 className="section-title">当前批次详情</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-sauce-500">批次号</span>
              <span className="font-medium text-sauce-800">{selectedBatch.batchNo}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-sauce-500">面粉配比</span>
              <span className="font-medium text-sauce-800">{selectedBatch.flourRatio}%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-sauce-500">菌种类型</span>
              <span className="font-medium text-sauce-800">{selectedBatch.strainType}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-sauce-500">接种量</span>
              <span className="font-medium text-sauce-800">{selectedBatch.inoculationAmount}%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-sauce-500">培养阶段</span>
              <span className={cn("badge", getStageColor(selectedBatch.stage))}>
                {getStageLabel(selectedBatch.stage)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-sauce-500">已培养</span>
              <span className="font-medium text-sauce-800">{selectedBatch.incubateHours} 小时</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-sauce-500">目标温度</span>
              <span className="font-medium text-sauce-800">{selectedBatch.targetTemperature}°C</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-sauce-500">目标湿度</span>
              <span className="font-medium text-sauce-800">{selectedBatch.targetHumidity}%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-sauce-500">操作人</span>
              <span className="font-medium text-sauce-800">{selectedBatch.operator}</span>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-cream-100">
            <button className="w-full btn-secondary flex items-center justify-center gap-2">
              <Activity className="w-4 h-4" />
              调整温湿度
            </button>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="section-title mb-0">制曲记录</h3>
          <button className="btn-primary flex items-center gap-2">
            <Plus className="w-4 h-4" />
            新建制曲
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
                  面粉配比
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                  菌种
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                  当前温度
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                  当前湿度
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                  培养阶段
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                  品质评分
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                  操作
                </th>
              </tr>
            </thead>
            <tbody>
              {mockQuMakingRecords.map((record) => (
                <tr
                  key={record.id}
                  className="border-b border-cream-100 hover:bg-cream-50 transition-colors cursor-pointer"
                  onClick={() => setSelectedBatch(record)}
                >
                  <td className="py-4 px-4">
                    <span className="font-medium text-sauce-800">{record.batchNo}</span>
                  </td>
                  <td className="py-4 px-4 text-sauce-700">{record.flourRatio}%</td>
                  <td className="py-4 px-4 text-sauce-700">{record.strainType}</td>
                  <td className="py-4 px-4">
                    <span className={cn(
                      "font-medium",
                      Math.abs(record.currentTemperature - record.targetTemperature) > 2
                        ? "text-red-600"
                        : "text-sauce-700"
                    )}>
                      {record.currentTemperature}°C
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span className={cn(
                      "font-medium",
                      Math.abs(record.currentHumidity - record.targetHumidity) > 5
                        ? "text-red-600"
                        : "text-sauce-700"
                    )}>
                      {record.currentHumidity}%
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span className={cn("badge", getStageColor(record.stage))}>
                      {getStageLabel(record.stage)}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    {record.qualityScore ? (
                      <span className="font-serif font-bold text-sauce-700">
                        {record.qualityScore}分
                      </span>
                    ) : (
                      <span className="text-cream-400">-</span>
                    )}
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
    </div>
  );
}
