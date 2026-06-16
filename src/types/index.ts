export type BatchStatus =
  | "pending"
  | "soaking"
  | "cooking"
  | "cooked"
  | "qu_making"
  | "qu_ready"
  | "fermenting"
  | "sun_exposure"
  | "mature"
  | "oil_extracted"
  | "bottled"
  | "completed";

export interface ProductionBatch {
  id: string;
  batchNo: string;
  startDate: string;
  status: BatchStatus;
  soybeanWeight: number;
  currentStage: string;
}

export interface SoybeanCookingRecord {
  id: string;
  batchId: string;
  batchNo: string;
  soakStartDate: string;
  soakHours: number;
  soakWaterAmount: number;
  cookDate: string;
  cookTemperature: number;
  cookMinutes: number;
  cookPressure: number;
  status: "pending" | "soaking" | "cooking" | "completed";
  operator: string;
  notes?: string;
}

export interface QuMakingRecord {
  id: string;
  batchId: string;
  batchNo: string;
  flourRatio: number;
  strainType: string;
  inoculationAmount: number;
  incubateStartDate: string;
  incubateHours: number;
  currentTemperature: number;
  currentHumidity: number;
  targetTemperature: number;
  targetHumidity: number;
  stage: "inoculation" | "germination" | "mycelium" | "spore" | "completed";
  status: "pending" | "in_progress" | "completed";
  qualityScore?: number;
  operator: string;
}

export interface FermentationRecord {
  id: string;
  batchId: string;
  batchNo: string;
  jarNo: string;
  saltConcentration: number;
  brineVolume: number;
  startDate: string;
  status: "pending" | "fermenting" | "completed";
  quWeight: number;
  operator: string;
  notes?: string;
}

export type JarStatus = "empty" | "fermenting" | "mature" | "maintenance";

export interface Jar {
  id: string;
  jarNo: string;
  row: number;
  col: number;
  status: JarStatus;
  batchId?: string;
  batchNo?: string;
  startDate?: string;
  days: number;
  capacity: number;
}

export interface SunExposureRecord {
  id: string;
  batchId: string;
  batchNo: string;
  jarNo: string;
  startDate: string;
  sunDays: number;
  stirCount: number;
  lastStirDate: string;
  nextStirTime: string;
  maturityLevel: number;
  status: "sun_exposing" | "stirred" | "mature";
  weatherRecords: WeatherRecord[];
}

export interface WeatherRecord {
  date: string;
  weather: "sunny" | "cloudy" | "rainy";
  temperature: number;
  sunHours: number;
}

export interface OilExtractionRecord {
  id: string;
  batchId: string;
  batchNo: string;
  oilType: "first" | "second" | "third";
  extractDate: string;
  extractVolume: number;
  qualityScore: number;
  aminoAcidNitrogen: number;
  totalAcid: number;
  saltContent: number;
  specificGravity: number;
  colorGrade: string;
  status: "pending" | "extracting" | "completed";
  operator: string;
}

export interface PressingRecord {
  id: string;
  batchId: string;
  batchNo: string;
  pressDate: string;
  mashWeight: number;
  oilOutput: number;
  dregsWeight: number;
  oilYield: number;
  status: "pending" | "pressing" | "completed";
  operator: string;
}

export interface BottlingRecord {
  id: string;
  batchId: string;
  batchNo: string;
  productType: "light_soy" | "dark_soy";
  productName: string;
  bottlingDate: string;
  bottleCount: number;
  volumePerBottle: number;
  totalVolume: number;
  batchNo_product: string;
  qualityGrade: "premium" | "grade1" | "grade2";
  status: "pending" | "bottling" | "completed" | "in_stock";
  operator: string;
  storageLocation: string;
}

export interface InventoryItem {
  id: string;
  productName: string;
  productType: "light_soy" | "dark_soy";
  spec: string;
  quantity: number;
  unit: string;
  batchNos: string[];
  lastUpdated: string;
  storageLocation: string;
}

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export interface SalesOrder {
  id: string;
  orderNo: string;
  customerName: string;
  customerPhone: string;
  customerAddress?: string;
  items: OrderItem[];
  totalAmount: number;
  orderDate: string;
  deliveryDate?: string;
  status: OrderStatus;
  remarks?: string;
  operator: string;
}

export interface OrderItem {
  id: string;
  productName: string;
  productType: "light_soy" | "dark_soy";
  spec: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
}

export interface Customer {
  id: string;
  name: string;
  contact: string;
  phone: string;
  address?: string;
  totalOrders: number;
  lastOrderDate: string;
  type: "wholesale" | "retail";
}

export interface TemperatureData {
  time: string;
  temperature: number;
  humidity: number;
}

export interface StatCardData {
  label: string;
  value: string | number;
  unit?: string;
  trend?: "up" | "down" | "stable";
  trendValue?: string;
  icon?: string;
}

export interface MenuItem {
  key: string;
  label: string;
  icon: string;
  path: string;
}

export const BatchStatusLabel: Record<BatchStatus, string> = {
  pending: "待处理",
  soaking: "浸泡中",
  cooking: "蒸煮中",
  cooked: "蒸煮完成",
  qu_making: "制曲中",
  qu_ready: "成曲完成",
  fermenting: "发酵中",
  sun_exposure: "晒露中",
  mature: "发酵成熟",
  oil_extracted: "抽油完成",
  bottled: "灌装完成",
  completed: "已完成",
};

export const JarStatusLabel: Record<JarStatus, string> = {
  empty: "空置",
  fermenting: "发酵中",
  mature: "已成熟",
  maintenance: "维护中",
};

export const OrderStatusLabel: Record<OrderStatus, string> = {
  pending: "待确认",
  confirmed: "已确认",
  processing: "处理中",
  shipped: "已发货",
  delivered: "已送达",
  cancelled: "已取消",
};
