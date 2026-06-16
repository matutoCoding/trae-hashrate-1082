import { useState } from "react";
import {
  Package,
  Droplets,
  Plus,
  ChevronRight,
  Search,
  FlaskConical,
  Scale,
  Clock,
  Info,
} from "lucide-react";
import StatCard from "../../components/ui/StatCard";
import { mockJars, mockFermentationRecords } from "../../data/mockData";
import { JarStatus } from "../../types";
import { cn } from "../../lib/utils";

const statusColors: Record<PackageStatus, string> = {
  empty: "bg-gray-200 border-gray-300",
  fermenting: "bg-gradient-to-br from-amber-400 to-amber-600 border-amber-500",
  mature: "bg-gradient-to-br from-green-400 to-green-600 border-green-500",
  maintenance: "bg-gradient-to-br from-red-300 to-red-500 border-red-400",
};

const statusLabels: Record<PackageStatus, string> = {
  empty: "空置",
  fermenting: "发酵中",
  mature: "已成熟",
  maintenance: "维护中",
};

export default function Fermentation() {
  const [selectedJar, setSelectedJar] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<PackageStatus | "all">("all");

  const filteredJars =
    filterStatus === "all"
      ? mockJars
      : mockJars.filter((j) => j.status === filterStatus);

  const stats = {
    total: mockJars.length,
    fermenting: mockJars.filter((j) => j.status === "fermenting").length,
    mature: mockJars.filter((j) => j.status === "mature").length,
    empty: mockJars.filter((j) => j.status === "empty").length,
  };

  const selectedJarData = mockJars.find((j) => j.id === selectedJar);

  const rows = Array.from(new Set(mockJars.map((j) => j.row))).sort();
  const cols = Array.from(new Set(mockJars.map((j) => j.col))).sort();

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="酱缸总数"
          value={stats.total}
          unit="口"
          icon={Package}
          color="primary"
        />
        <StatCard
          title="发酵中"
          value={stats.fermenting}
          unit="口"
          icon={FlaskConical}
          trend="up"
          trendValue="较上周 +3"
          color="warning"
        />
        <StatCard
          title="已成熟"
          value={stats.mature}
          unit="口"
          icon={Scale}
          color="success"
        />
        <StatCard
          title="空置缸"
          value={stats.empty}
          unit="口"
          icon={Clock}
          color="info"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="section-title mb-0">晒场缸位分布</h3>
            <div className="flex items-center gap-3">
              <div className="relative">
                <input
                  type="text"
                  placeholder="搜索缸号..."
                  className="input-field pl-9 w-44 text-sm"
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cream-400" />
              </div>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value as JarStatus | "all")}
                className="select-field text-sm w-28"
              >
                <option value="all">全部状态</option>
                <option value="fermenting">发酵中</option>
                <option value="mature">已成熟</option>
                <option value="empty">空置</option>
                <option value="maintenance">维护中</option>
              </select>
            </div>
          </div>

          <div className="mb-4 flex items-center gap-4 flex-wrap">
            {Object.entries(statusLabels).map(([status, label]) => (
              <div key={status} className="flex items-center gap-2">
                <div
                  className={cn(
                    "w-4 h-4 rounded border",
                    statusColors[status as JarStatus]
                  )}
                />
                <span className="text-xs text-sauce-500">{label}</span>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-br from-cream-50 to-cream-100 rounded-xl p-6 border border-cream-200">
            <div className="flex flex-col gap-2">
              {rows.map((row) => (
                <div key={row} className="flex items-center gap-2">
                  <span className="w-8 text-sm text-sauce-400 font-medium">
                    {row}排
                  </span>
                  <div className="flex gap-2 flex-1 justify-center">
                    {cols.map((col) => {
                      const jar = mockJars.find((j) => j.row === row && j.col === col);
                      const isSelected = jar?.id === selectedJar;
                      const isFiltered =
                        filterStatus === "all" || jar?.status === filterStatus;

                      return (
                        <button
                          key={`${row}-${col}`}
                          onClick={() => jar && setSelectedJar(jar.id)}
                          disabled={!jar}
                          className={cn(
                            "w-14 h-14 rounded-lg border-2 flex items-center justify-center transition-all duration-200 relative group",
                            jar
                              ? isFiltered
                                ? cn(
                                    statusColors[jar.status],
                                    isSelected
                                      ? "ring-2 ring-sauce-500 ring-offset-2 scale-110"
                                      : "hover:scale-105 cursor-pointer"
                                  )
                                : "opacity-30 cursor-not-allowed"
                              : "bg-cream-100 border-dashed border-cream-300"
                          )}
                        >
                          {jar && (
                            <>
                              <Package
                                className={cn(
                                  "w-6 h-6",
                                  jar.status === "empty"
                                    ? "text-gray-400"
                                    : "text-white/90"
                                )}
                              />
                              <span
                                className={cn(
                                  "absolute -bottom-5 text-[10px] font-medium",
                                  jar.status === "empty"
                                    ? "text-gray-400"
                                    : "text-sauce-600"
                                )}
                              >
                                {jar.jarNo}
                              </span>
                              {jar.status !== "empty" && jar.status !== "maintenance" && (
                                <div className="absolute -top-1 -right-1 w-5 h-5 bg-white rounded-full shadow flex items-center justify-center text-[9px] font-bold text-sauce-700">
                                  {jar.days}
                                </div>
                              )}
                              {jar.status === "mature" && (
                                <div className="absolute -top-2 -right-2 w-5 h-5 bg-green-500 rounded-full animate-pulse flex items-center justify-center">
                                  <span className="text-white text-[10px]">✓</span>
                                </div>
                              )}
                            </>
                          )}
                        </button>
                      );
                    })}
                  </div>
                  <span className="w-8 text-sm text-sauce-400 font-medium">
                    {row}排
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-cream-200 flex items-center justify-center gap-8">
              <div className="text-center">
                <p className="text-xs text-sauce-500 mb-1">晒场规模</p>
                <p className="font-serif text-lg font-bold text-sauce-700">
                  {rows.length}排 × {cols.length}列
                </p>
              </div>
              <div className="h-8 w-px bg-cream-300" />
              <div className="text-center">
                <p className="text-xs text-sauce-500 mb-1">总缸数</p>
                <p className="font-serif text-lg font-bold text-sauce-700">
                  {mockJars.length} 口
                </p>
              </div>
              <div className="h-8 w-px bg-cream-300" />
              <div className="text-center">
                <p className="text-xs text-sauce-500 mb-1">使用率</p>
                <p className="font-serif text-lg font-bold text-sauce-700">
                  {Math.round(((stats.total - stats.empty) / stats.total) * 100)}%
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card">
            <h3 className="section-title">缸位详情</h3>
            {selectedJarData ? (
              <div className="space-y-4">
                <div className="flex items-center gap-4 pb-4 border-b border-cream-100">
                  <div
                    className={cn(
                      "w-16 h-16 rounded-xl flex items-center justify-center",
                      statusColors[selectedJarData.status]
                    )}
                  >
                    <Package
                      className={cn(
                        "w-8 h-8",
                        selectedJarData.status === "empty"
                          ? "text-gray-400"
                          : "text-white"
                      )}
                    />
                  </div>
                  <div>
                    <p className="font-serif text-lg font-bold text-sauce-800">
                      {selectedJarData.jarNo}
                    </p>
                    <span
                      className={cn(
                        "badge",
                        selectedJarData.status === "fermenting" && "badge-warning",
                        selectedJarData.status === "mature" && "badge-success",
                        selectedJarData.status === "empty" && "badge-info",
                        selectedJarData.status === "maintenance" && "badge-danger"
                      )}
                    >
                      {statusLabels[selectedJarData.status]}
                    </span>
                  </div>
                </div>

                {selectedJarData.batchNo && (
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-sauce-500">生产批次</span>
                      <span className="font-medium text-sauce-800">
                        {selectedJarData.batchNo}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-sauce-500">入缸日期</span>
                      <span className="font-medium text-sauce-800">
                        {selectedJarData.startDate}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-sauce-500">发酵天数</span>
                      <span className="font-medium text-sauce-800">
                        {selectedJarData.days} 天
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-sauce-500">缸容量</span>
                      <span className="font-medium text-sauce-800">
                        {selectedJarData.capacity} 公斤
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-sauce-500">位置</span>
                      <span className="font-medium text-sauce-800">
                        {selectedJarData.row}排 {selectedJarData.col}列
                      </span>
                    </div>
                  </div>
                )}

                {selectedJarData.status === "empty" && (
                  <div className="py-4">
                    <button className="w-full btn-primary flex items-center justify-center gap-2">
                      <Plus className="w-4 h-4" />
                      安排下缸
                    </button>
                  </div>
                )}

                {selectedJarData.status === "fermenting" && (
                  <div className="pt-4 border-t border-cream-100">
                    <button className="w-full btn-secondary flex items-center justify-center gap-2">
                      <Info className="w-4 h-4" />
                      查看详情
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-8 text-sauce-400">
                <Package className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p className="text-sm">点击缸位查看详情</p>
              </div>
            )}
          </div>

          <div className="card">
            <h3 className="section-title">快速操作</h3>
            <div className="space-y-3">
              <button className="w-full btn-primary flex items-center justify-center gap-2">
                <Plus className="w-4 h-4" />
                新建下缸记录
              </button>
              <button className="w-full btn-secondary flex items-center justify-center gap-2">
                <Droplets className="w-4 h-4" />
                盐水配比计算
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="section-title mb-0">下缸记录</h3>
          <button className="btn-primary flex items-center gap-2">
            <Plus className="w-4 h-4" />
            新建记录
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
                  缸号
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                  成曲重量
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                  盐水浓度
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                  盐水用量
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                  入缸日期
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
              {mockFermentationRecords.map((record) => (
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
                    <span className="font-medium text-sauce-700">
                      {record.jarNo}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-sauce-700">
                    {record.quWeight} kg
                  </td>
                  <td className="py-4 px-4 text-sauce-700">
                    {record.saltConcentration}%
                  </td>
                  <td className="py-4 px-4 text-sauce-700">
                    {record.brineVolume} L
                  </td>
                  <td className="py-4 px-4 text-sauce-700">{record.startDate}</td>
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
        </div>
      </div>
    </div>
  );
}
