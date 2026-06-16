import { useState, useEffect } from "react";
import {
  Sun,
  Cloud,
  CloudRain,
  Clock,
  RefreshCw,
  Droplets,
  Thermometer,
  Calendar,
  Plus,
  ChevronRight,
  AlertCircle,
  CheckCircle,
  Gauge,
  Wind,
  Package,
} from "lucide-react";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
} from "recharts";
import StatCard from "../../components/ui/StatCard";
import { mockSunExposureRecords, mockWeatherForecast, mockJars } from "../../data/mockData";
import { cn } from "../../lib/utils";

const maturityIndicators = [
  { label: "色泽", value: 85 },
  { label: "香气", value: 78 },
  { label: "滋味", value: 82 },
  { label: "体态", value: 90 },
  { label: "酸度", value: 75 },
  { label: "盐度", value: 88 },
];

const radarData = maturityIndicators.map((item) => ({
  subject: item.label,
  value: item.value,
  fullMark: 100,
}));

export default function SunExposure() {
  const [timeLeft, setTimeLeft] = useState({ hours: 2, minutes: 35, seconds: 20 });
  const [selectedRecord, setSelectedRecord] = useState(mockSunExposureRecords[0]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;
        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        }
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const getWeatherIcon = (weather: string) => {
    switch (weather) {
      case "sunny":
        return <Sun className="w-6 h-6 text-amber-500" />;
      case "cloudy":
        return <Cloud className="w-6 h-6 text-gray-500" />;
      case "rainy":
        return <CloudRain className="w-6 h-6 text-blue-500" />;
      default:
        return <Sun className="w-6 h-6" />;
    }
  };

  const getWeatherLabel = (weather: string) => {
    const labels: Record<string, string> = {
      sunny: "晴天",
      cloudy: "多云",
      rainy: "雨天",
    };
    return labels[weather] || weather;
  };

  const sunDays = mockSunExposureRecords.reduce((sum, r) => sum + r.sunDays, 0);
  const totalJars = mockJars.filter((j) => j.status === "fermenting" || j.status === "mature").length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="晒露中缸数"
          value={totalJars}
          unit="口"
          icon={Sun}
          color="primary"
        />
        <StatCard
          title="累计晒露"
          value={sunDays}
          unit="天"
          icon={Calendar}
          trend="up"
          trendValue="较上月 +15%"
          color="warning"
        />
        <StatCard
          title="今日翻酱"
          value="12"
          unit="次"
          icon={RefreshCw}
          color="success"
        />
        <StatCard
          title="待成熟"
          value="3"
          unit="批"
          icon={Gauge}
          trend="up"
          trendValue="预计3天后成熟2批"
          color="info"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="card">
            <h3 className="section-title">天气预报</h3>
            <div className="grid grid-cols-4 gap-4">
              {mockWeatherForecast.map((day, index) => (
                <div
                  key={index}
                  className={cn(
                    "text-center p-4 rounded-xl transition-all",
                    index === 0
                      ? "bg-gradient-to-b from-sauce-50 to-amberGold-50 border border-amberGold-200"
                      : "bg-cream-50 border border-cream-200"
                  )}
                >
                  <p className="text-sm font-medium text-sauce-700 mb-2">
                    {day.date}
                  </p>
                  <div className="flex justify-center mb-2">
                    {getWeatherIcon(day.weather)}
                  </div>
                  <p className="text-xs text-sauce-500 mb-1">
                    {getWeatherLabel(day.weather)}
                  </p>
                  <p className="font-serif text-lg font-bold text-sauce-800">
                    {day.temperature}°C
                  </p>
                  <p className="text-xs text-sauce-500 mt-1">
                    日照 {day.sunHours}h
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-cream-100 flex items-center justify-between text-sm">
              <div className="flex items-center gap-2 text-sauce-500">
                <AlertCircle className="w-4 h-4 text-amber-500" />
                <span>今日日照充足，适合翻酱晒露</span>
              </div>
              <button className="text-sauce-600 hover:text-sauce-800 font-medium">
                查看更多
              </button>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="section-title mb-0">翻酱倒计时</h3>
              <span className="badge badge-warning flex items-center gap-1">
                <Clock className="w-3 h-3" />
                下次翻酱
              </span>
            </div>

            <div className="bg-gradient-to-r from-amberGold-50 via-sauce-50 to-amberGold-50 rounded-xl p-6 border border-amberGold-200">
              <div className="flex items-center justify-center gap-6 mb-6">
                <div className="text-center">
                  <div className="w-20 h-20 rounded-2xl bg-white shadow-lg flex items-center justify-center">
                    <span className="font-serif text-4xl font-bold text-sauce-700">
                      {String(timeLeft.hours).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="text-sm text-sauce-500 mt-2">时</p>
                </div>
                <span className="font-serif text-4xl font-bold text-sauce-400">:</span>
                <div className="text-center">
                  <div className="w-20 h-20 rounded-2xl bg-white shadow-lg flex items-center justify-center">
                    <span className="font-serif text-4xl font-bold text-sauce-700">
                      {String(timeLeft.minutes).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="text-sm text-sauce-500 mt-2">分</p>
                </div>
                <span className="font-serif text-4xl font-bold text-sauce-400">:</span>
                <div className="text-center">
                  <div className="w-20 h-20 rounded-2xl bg-white shadow-lg flex items-center justify-center">
                    <span className="font-serif text-4xl font-bold text-sauce-700">
                      {String(timeLeft.seconds).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="text-sm text-sauce-500 mt-2">秒</p>
                </div>
              </div>

              <div className="flex items-center justify-center gap-4 mb-4">
                <div className="flex items-center gap-2 text-sm">
                  <Package className="w-4 h-4 text-amber-600" />
                  <span className="text-sauce-600">缸号：{selectedRecord.jarNo}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="w-4 h-4 text-amber-600" />
                  <span className="text-sauce-600">批次：{selectedRecord.batchNo}</span>
                </div>
              </div>

              <div className="flex items-center justify-center gap-3">
                <button className="btn-primary flex items-center gap-2">
                  <RefreshCw className="w-4 h-4" />
                  立即翻酱
                </button>
                <button className="btn-secondary flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  推迟提醒
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card">
            <h3 className="section-title">发酵成熟度</h3>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#EDE2CF" />
                  <PolarAngleAxis
                    dataKey="subject"
                    tick={{ fill: "#8B4513", fontSize: 11 }}
                  />
                  <PolarRadiusAxis
                    angle={30}
                    domain={[0, 100]}
                    tick={{ fill: "#B06A2F", fontSize: 9 }}
                    axisLine={false}
                  />
                  <Radar
                    name="成熟度"
                    dataKey="value"
                    stroke="#8B4513"
                    fill="#D4A574"
                    fillOpacity={0.5}
                    strokeWidth={2}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 pt-4 border-t border-cream-100">
              <div className="flex items-center justify-between">
                <span className="text-sm text-sauce-500">综合成熟度</span>
                <span className="font-serif text-2xl font-bold text-sauce-700">
                  {selectedRecord.maturityLevel}%
                </span>
              </div>
              <div className="mt-2 h-2 bg-cream-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-400 to-sauce-600 rounded-full transition-all duration-1000"
                  style={{ width: `${selectedRecord.maturityLevel}%` }}
                />
              </div>
              <p className="text-xs text-sauce-400 mt-2 text-center">
                预计还需 {Math.ceil((100 - selectedRecord.maturityLevel) / 2)} 天成熟
              </p>
            </div>
          </div>

          <div className="card">
            <h3 className="section-title">今日统计</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-cream-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                    <Sun className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-sm text-sauce-600">日照时长</p>
                    <p className="font-medium text-sauce-800">10 小时</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-cream-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                    <Wind className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-sauce-600">通风情况</p>
                    <p className="font-medium text-sauce-800">良好</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-cream-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                    <Thermometer className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-sauce-600">酱醪温度</p>
                    <p className="font-medium text-sauce-800">32°C</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="section-title mb-0">晒露记录</h3>
          <button className="btn-primary flex items-center gap-2">
            <Plus className="w-4 h-4" />
            记录翻酱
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
                  晒露天数
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                  翻酱次数
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                  上次翻酱
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-sauce-500">
                  成熟度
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
              {mockSunExposureRecords.map((record) => (
                <tr
                  key={record.id}
                  className="border-b border-cream-100 hover:bg-cream-50 transition-colors"
                  onClick={() => setSelectedRecord(record)}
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
                    {record.sunDays} 天
                  </td>
                  <td className="py-4 px-4 text-sauce-700">
                    {record.stirCount} 次
                  </td>
                  <td className="py-4 px-4 text-sauce-700">
                    {record.lastStirDate}
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-2 bg-cream-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-amber-400 to-sauce-600 rounded-full"
                          style={{ width: `${record.maturityLevel}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium text-sauce-700">
                        {record.maturityLevel}%
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    {record.status === "mature" ? (
                      <span className="badge badge-success flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" />
                        已成熟
                      </span>
                    ) : (
                      <span className="badge badge-warning">晒露中</span>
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
