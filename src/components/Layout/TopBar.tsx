import { useEffect, useState } from "react";
import { Bell, Settings, User, Calendar } from "lucide-react";
import { useLocation } from "react-router-dom";

const pageTitles: Record<string, string> = {
  "/": "黄豆蒸煮",
  "/qu-making": "制曲培养",
  "/fermentation": "下缸落酱",
  "/sun-exposure": "晒露翻酱",
  "/oil-extraction": "抽油淋油",
  "/bottling": "灌装成品",
  "/orders": "销售订单",
};

export default function TopBar() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const location = useLocation();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("zh-CN", {
      year: "numeric",
      month: "long",
      day: "numeric",
      weekday: "long",
    });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("zh-CN", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  const pageTitle = pageTitles[location.pathname] || "酱园管理系统";

  return (
    <header className="h-16 bg-white/80 backdrop-blur-sm border-b border-cream-200 px-6 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center gap-4">
        <h2 className="font-serif text-xl font-semibold text-sauce-800">
          {pageTitle}
        </h2>
        <div className="h-6 w-px bg-cream-300" />
        <div className="flex items-center gap-2 text-sauce-500 text-sm">
          <Calendar className="w-4 h-4" />
          <span>{formatDate(currentTime)}</span>
          <span className="font-mono font-medium text-sauce-700 ml-1">
            {formatTime(currentTime)}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          className="relative p-2 rounded-lg text-sauce-500 hover:bg-cream-100 hover:text-sauce-700 transition-colors"
          title="通知"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
        </button>
        <button
          className="p-2 rounded-lg text-sauce-500 hover:bg-cream-100 hover:text-sauce-700 transition-colors"
          title="设置"
        >
          <Settings className="w-5 h-5" />
        </button>
        <div className="h-6 w-px bg-cream-300" />
        <div className="flex items-center gap-3 pl-1">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-sauce-500 to-sauce-700 flex items-center justify-center shadow-md">
            <User className="w-5 h-5 text-white" />
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-sauce-700">李师傅</p>
            <p className="text-xs text-sauce-400">酱园技师</p>
          </div>
        </div>
      </div>
    </header>
  );
}
