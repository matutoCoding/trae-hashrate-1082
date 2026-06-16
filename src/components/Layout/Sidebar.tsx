import { NavLink } from "react-router-dom";
import {
  Droplets,
  Beaker,
  Package,
  Sun,
  FlaskConical,
  ShoppingCart,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";
import { cn } from "../../lib/utils";

const menuItems = [
  {
    key: "soybean",
    label: "黄豆蒸煮",
    icon: Droplets,
    path: "/",
  },
  {
    key: "qu-making",
    label: "制曲培养",
    icon: Beaker,
    path: "/qu-making",
  },
  {
    key: "fermentation",
    label: "下缸落酱",
    icon: Package,
    path: "/fermentation",
  },
  {
    key: "sun-exposure",
    label: "晒露翻酱",
    icon: Sun,
    path: "/sun-exposure",
  },
  {
    key: "oil-extraction",
    label: "抽油淋油",
    icon: FlaskConical,
    path: "/oil-extraction",
  },
  {
    key: "bottling",
    label: "灌装成品",
    icon: Package,
    path: "/bottling",
  },
  {
    key: "orders",
    label: "销售订单",
    icon: ShoppingCart,
    path: "/orders",
  },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "h-screen bg-gradient-to-b from-sauce-800 to-sauce-900 text-white transition-all duration-300 ease-in-out flex flex-col",
        collapsed ? "w-20" : "w-64"
      )}
    >
      <div className="h-16 flex items-center justify-between px-4 border-b border-sauce-700/50">
        {!collapsed && (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-amberGold-500 flex items-center justify-center shadow-lg">
              <Package className="w-6 h-6 text-sauce-900" />
            </div>
            <div>
              <h1 className="font-serif text-lg font-bold text-amberGold-100">
                酱园管理
              </h1>
              <p className="text-xs text-sauce-300">传统工艺 · 匠心酿造</p>
            </div>
          </div>
        )}
        {collapsed && (
          <div className="w-full flex justify-center">
            <div className="w-10 h-10 rounded-lg bg-amberGold-500 flex items-center justify-center">
              <Jar className="w-6 h-6 text-sauce-900" />
            </div>
          </div>
        )}
      </div>

      <nav className="flex-1 py-4 overflow-y-auto scrollbar-thin">
        <ul className="space-y-1 px-3">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.key}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200",
                      "hover:bg-sauce-700/50 hover:text-amberGold-200",
                      isActive
                        ? "bg-sauce-700 text-amberGold-300 shadow-inner"
                        : "text-sauce-200",
                      collapsed && "justify-center px-0"
                    )
                  }
                  title={collapsed ? item.label : undefined}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  {!collapsed && (
                    <span className="text-sm font-medium">{item.label}</span>
                  )}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-sauce-700/50 p-3">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center py-2 rounded-lg text-sauce-300 hover:bg-sauce-700/50 hover:text-amberGold-200 transition-colors"
          title={collapsed ? "展开侧边栏" : "收起侧边栏"}
        >
          {collapsed ? (
            <ChevronRight className="w-5 h-5" />
          ) : (
            <>
              <span className="text-sm mr-2">收起菜单</span>
              <ChevronLeft className="w-5 h-5" />
            </>
          )}
        </button>
      </div>
    </aside>
  );
}
