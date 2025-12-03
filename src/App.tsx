import React, { useState, useEffect } from "react";
import {
  Trash2,
  Plus,
  Wallet,
  TrendingUp,
  TrendingDown,
  Sparkles,
  Loader2,
  ArrowUpRight,
  ArrowDownRight,
  User,
  CreditCard,
  Landmark,
  Coins,
  Briefcase,
  PiggyBank,
  X,
  Check,
  Moon,
  Sun,
  ArrowRightLeft,
  Settings,
  Edit2,
  Utensils,
  Car,
  ShoppingBag,
  Home,
  Gamepad2,
  Heart,
  GraduationCap,
  MoreHorizontal,
  Banknote,
  Gift,
  Store,
  Zap,
  Smartphone,
  Coffee,
  PieChart,
  BarChart3,
  Calendar,
  Trophy,
  Target,
  AlertCircle,
  Repeat,
  Bell,
  Download,
} from "lucide-react";

// --- Constants: Categories ---
const CATEGORIES = {
  expense: [
    {
      id: "food",
      name: "อาหาร",
      icon: Utensils,
      color: "bg-orange-100 text-orange-600",
      hex: "#ea580c",
    },
    {
      id: "transport",
      name: "เดินทาง",
      icon: Car,
      color: "bg-blue-100 text-blue-600",
      hex: "#2563eb",
    },
    {
      id: "shopping",
      name: "ช้อปปิ้ง",
      icon: ShoppingBag,
      color: "bg-pink-100 text-pink-600",
      hex: "#db2777",
    },
    {
      id: "bills",
      name: "บิล/น้ำไฟ",
      icon: Zap,
      color: "bg-yellow-100 text-yellow-600",
      hex: "#ca8a04",
    },
    {
      id: "home",
      name: "ที่อยู่อาศัย",
      icon: Home,
      color: "bg-purple-100 text-purple-600",
      hex: "#9333ea",
    },
    {
      id: "mobile",
      name: "เน็ต/โทร",
      icon: Smartphone,
      color: "bg-sky-100 text-sky-600",
      hex: "#0284c7",
    },
    {
      id: "health",
      name: "สุขภาพ",
      icon: Heart,
      color: "bg-red-100 text-red-600",
      hex: "#dc2626",
    },
    {
      id: "education",
      name: "การศึกษา",
      icon: GraduationCap,
      color: "bg-indigo-100 text-indigo-600",
      hex: "#4f46e5",
    },
    {
      id: "entertainment",
      name: "บันเทิง",
      icon: Gamepad2,
      color: "bg-violet-100 text-violet-600",
      hex: "#7c3aed",
    },
    {
      id: "cafe",
      name: "คาเฟ่",
      icon: Coffee,
      color: "bg-amber-100 text-amber-700",
      hex: "#b45309",
    },
    {
      id: "other_exp",
      name: "อื่นๆ",
      icon: MoreHorizontal,
      color: "bg-gray-100 text-gray-600",
      hex: "#4b5563",
    },
  ],
  income: [
    {
      id: "salary",
      name: "เงินเดือน",
      icon: Banknote,
      color: "bg-emerald-100 text-emerald-600",
      hex: "#059669",
    },
    {
      id: "business",
      name: "ธุรกิจ",
      icon: Store,
      color: "bg-blue-100 text-blue-600",
      hex: "#2563eb",
    },
    {
      id: "bonus",
      name: "โบนัส",
      icon: Gift,
      color: "bg-pink-100 text-pink-600",
      hex: "#db2777",
    },
    {
      id: "invest",
      name: "ลงทุน",
      icon: TrendingUp,
      color: "bg-purple-100 text-purple-600",
      hex: "#9333ea",
    },
    {
      id: "other_inc",
      name: "อื่นๆ",
      icon: MoreHorizontal,
      color: "bg-gray-100 text-gray-600",
      hex: "#4b5563",
    },
  ],
  transfer: [
    {
      id: "transfer",
      name: "โอนเงิน",
      icon: ArrowRightLeft,
      color: "bg-slate-100 text-slate-600",
      hex: "#64748b",
    },
  ],
};

// --- Utility: Format Currency ---
// FIXED: Added explicit type annotation for amount
const formatCurrency = (amount: number | string) => {
  return (
    "฿" +
    Number(amount).toLocaleString("th-TH", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })
  );
};

// --- Utility: Get SVG Pie Chart Coordinates ---
const getCoordinatesForPercent = (percent: number) => {
  const x = Math.cos(2 * Math.PI * percent);
  const y = Math.sin(2 * Math.PI * percent);
  return [x, y];
};

// --- Utility: Date Keys ---
const getLocalDateKey = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

// --- Component: Recurring Alert Widget ---
const RecurringAlert = ({ recurring, onPay }: any) => {
  const dueItems = recurring.filter((item: any) => {
    const today = new Date();
    const currentDay = today.getDate();
    const lastPaid = item.lastPaidDate ? new Date(item.lastPaidDate) : null;

    // Logic: Due if lastPaid is NOT in current month AND today >= dueDay
    const isPaidThisMonth =
      lastPaid &&
      lastPaid.getMonth() === today.getMonth() &&
      lastPaid.getFullYear() === today.getFullYear();

    return !isPaidThisMonth && currentDay >= item.dueDay;
  });

  if (dueItems.length === 0) return null;

  return (
    <div className="mb-6 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-2xl p-4 shadow-sm animate-in slide-in-from-top-2">
      <h4 className="text-orange-700 dark:text-orange-400 font-bold text-sm mb-3 flex items-center gap-2">
        <Bell size={16} className="fill-orange-500" /> บิลที่ต้องจ่ายเดือนนี้
      </h4>
      <div className="space-y-2">
        {dueItems.map((item: any) => (
          <div
            key={item.id}
            className="flex items-center justify-between bg-white dark:bg-slate-800 p-3 rounded-xl border border-orange-100 dark:border-slate-700"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500">
                <Repeat size={16} />
              </div>
              <div>
                <p className="font-bold text-sm text-slate-700 dark:text-slate-200">
                  {item.text}
                </p>
                <p className="text-[10px] text-slate-400">
                  ครบกำหนดวันที่ {item.dueDay}
                </p>
              </div>
            </div>
            <button
              onClick={() => onPay(item)}
              className="bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold px-3 py-2 rounded-lg transition-colors flex items-center gap-1"
            >
              จ่าย {formatCurrency(item.amount)}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- Component: Manage Recurring Modal ---
const ManageRecurring = ({
  isOpen,
  onClose,
  recurring,
  onAdd,
  onDelete,
  accounts,
}: any) => {
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
  const [dueDay, setDueDay] = useState("1");
  const [categoryId, setCategoryId] = useState(CATEGORIES.expense[3].id); // Default to Bills
  const [accountId, setAccountId] = useState(accounts[0]?.id || "");

  if (!isOpen) return null;

  const handleAdd = () => {
    if (!text || !amount || !accountId) return;

    onAdd({
      id: Date.now(),
      text,
      amount: Number(amount),
      dueDay: Number(dueDay),
      categoryId,
      accountId: Number(accountId),
      lastPaidDate: null, // Never paid yet
    });

    setText("");
    setAmount("");
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 w-full max-w-md p-6 rounded-t-3xl sm:rounded-3xl h-[85vh] sm:h-auto overflow-hidden flex flex-col shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
            <Repeat size={24} className="text-blue-500" /> รายการจ่ายประจำ
          </h3>
          <button
            onClick={onClose}
            className="bg-slate-100 dark:bg-slate-800 p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400"
          >
            <X size={20} />
          </button>
        </div>

        <div className="overflow-y-auto flex-1 pr-1 pb-4 space-y-4">
          {/* Add Form */}
          <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
            <h4 className="text-xs font-bold text-slate-500 uppercase mb-3">
              เพิ่มรายการใหม่
            </h4>
            <div className="grid gap-3">
              <input
                type="text"
                placeholder="ชื่อรายการ (เช่น Netflix, ค่าหอ)"
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="w-full p-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-xl text-sm"
              />
              <div className="flex gap-2">
                <input
                  type="number"
                  placeholder="จำนวนเงิน"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="flex-1 p-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-xl text-sm"
                />
                <div className="flex items-center bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-xl px-2 w-1/3">
                  <span className="text-[10px] text-slate-400 mr-1">
                    ทุกวันที่
                  </span>
                  <select
                    value={dueDay}
                    onChange={(e) => setDueDay(e.target.value)}
                    className="bg-transparent text-sm font-bold w-full outline-none dark:text-white"
                  >
                    {[...Array(31).keys()].map((i) => (
                      <option key={i + 1} value={i + 1}>
                        {i + 1}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex gap-2">
                <select
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  className="flex-1 p-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-xl text-sm"
                >
                  {CATEGORIES.expense.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <select
                  value={accountId}
                  onChange={(e) => setAccountId(e.target.value)}
                  className="flex-1 p-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-xl text-sm"
                >
                  {accounts.map((a: any) => (
                    <option key={a.id} value={a.id}>
                      {a.name}
                    </option>
                  ))}
                </select>
              </div>

              <button
                onClick={handleAdd}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl mt-1 flex items-center justify-center gap-2"
              >
                <Plus size={18} /> บันทึก
              </button>
            </div>
          </div>

          {/* List */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-500 uppercase ml-1">
              รายการที่บันทึกไว้
            </h4>
            {recurring.length === 0 ? (
              <p className="text-center text-slate-400 text-sm py-4">
                ยังไม่มีรายการจ่ายประจำ
              </p>
            ) : (
              recurring.map((item: any) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between bg-white dark:bg-slate-800 p-3 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm"
                >
                  <div>
                    <p className="font-bold text-slate-700 dark:text-slate-200">
                      {item.text}
                    </p>
                    <p className="text-xs text-slate-400">
                      จ่าย {formatCurrency(item.amount)} ทุกวันที่ {item.dueDay}
                    </p>
                  </div>
                  <button
                    onClick={() => onDelete(item.id)}
                    className="text-slate-300 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Component: Manage Budgets ---
const ManageBudgets = ({
  isOpen,
  onClose,
  budgets,
  onAdd,
  onDelete,
  transactions,
}: any) => {
  const [newAmount, setNewAmount] = useState("");
  const [newType, setNewType] = useState("category");
  const [newCategory, setNewCategory] = useState(CATEGORIES.expense[0].id);

  if (!isOpen) return null;

  const currentMonthTx = transactions.filter((t: any) => {
    if (!t.date) return false;
    const tDate = new Date(t.date);
    const now = new Date();
    return (
      tDate.getMonth() === now.getMonth() &&
      tDate.getFullYear() === now.getFullYear()
    );
  });

  const totalIncome = currentMonthTx
    .filter((t: any) => t.amount > 0 && t.categoryId !== "transfer")
    .reduce((sum: number, t: any) => sum + t.amount, 0);
  const totalExpense = Math.abs(
    currentMonthTx
      .filter((t: any) => t.amount < 0 && t.categoryId !== "transfer")
      .reduce((sum: number, t: any) => sum + t.amount, 0)
  );
  const currentSavings = totalIncome - totalExpense;

  const handleAdd = () => {
    if (!newAmount) return;
    onAdd({
      id: Date.now(),
      type: newType,
      categoryId: newType === "category" ? newCategory : null,
      targetAmount: Number(newAmount),
    });
    setNewAmount("");
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 w-full max-w-md p-6 rounded-t-3xl sm:rounded-3xl h-[85vh] sm:h-auto overflow-hidden flex flex-col shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
            <Target size={24} className="text-rose-500" /> เป้าหมายงบประมาณ
          </h3>
          <button
            onClick={onClose}
            className="bg-slate-100 dark:bg-slate-800 p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400"
          >
            <X size={20} />
          </button>
        </div>

        <div className="overflow-y-auto flex-1 pr-1 pb-4 space-y-4">
          <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 mb-6">
            <div className="flex gap-2 mb-3">
              <button
                onClick={() => setNewType("category")}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-colors ${
                  newType === "category"
                    ? "bg-white dark:bg-slate-700 shadow text-slate-800 dark:text-white"
                    : "text-slate-400"
                }`}
              >
                จำกัดงบใช้จ่าย
              </button>
              <button
                onClick={() => setNewType("savings")}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-colors ${
                  newType === "savings"
                    ? "bg-white dark:bg-slate-700 shadow text-slate-800 dark:text-white"
                    : "text-slate-400"
                }`}
              >
                เป้าหมายเงินออม
              </button>
            </div>

            <div className="flex gap-2">
              {newType === "category" && (
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="flex-1 p-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-xl text-sm min-w-0"
                >
                  {CATEGORIES.expense.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              )}
              <input
                type="number"
                placeholder="จำนวนเงินเป้าหมาย"
                value={newAmount}
                onChange={(e) => setNewAmount(e.target.value)}
                className="flex-1 p-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-xl text-sm min-w-0"
              />
              <button
                onClick={handleAdd}
                className="bg-slate-900 dark:bg-emerald-600 text-white p-2 rounded-xl"
              >
                <Plus size={20} />
              </button>
            </div>
          </div>

          {budgets.length === 0 ? (
            <div className="text-center py-8 text-slate-400">
              <Target size={48} className="mx-auto mb-2 opacity-20" />
              <p>ยังไม่มีการตั้งเป้าหมาย</p>
            </div>
          ) : (
            budgets.map((budget: any) => {
              let currentAmount = 0;
              let title = "";
              let icon = Target;
              let isSavings = false;

              if (budget.type === "savings") {
                currentAmount = currentSavings;
                title = "เงินออมสุทธิ (เดือนนี้)";
                icon = PiggyBank;
                isSavings = true;
              } else {
                const cat = CATEGORIES.expense.find(
                  (c) => c.id === budget.categoryId
                );
                title = cat ? cat.name : "Unknown";
                icon = cat ? cat.icon : Target;
                currentAmount = Math.abs(
                  currentMonthTx
                    .filter(
                      (t: any) =>
                        t.categoryId === budget.categoryId && t.amount < 0
                    )
                    .reduce((sum: number, t: any) => sum + t.amount, 0)
                );
              }

              const percent = Math.min(
                (currentAmount / budget.targetAmount) * 100,
                100
              );

              let progressColor = "bg-emerald-500";
              if (!isSavings) {
                if (percent > 100) progressColor = "bg-red-600";
                else if (percent > 80) progressColor = "bg-red-500";
                else if (percent > 50) progressColor = "bg-yellow-500";
              } else {
                if (percent >= 100) progressColor = "bg-emerald-500";
                else if (percent > 50) progressColor = "bg-yellow-500";
                else progressColor = "bg-red-500";
              }

              const isOverBudget =
                !isSavings && currentAmount > budget.targetAmount;

              return (
                <div
                  key={budget.id}
                  className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm relative overflow-hidden group"
                >
                  <div className="flex justify-between items-start mb-2 relative z-10">
                    <div className="flex items-center gap-2">
                      <div
                        className={`p-1.5 rounded-lg ${
                          isSavings
                            ? "bg-emerald-100 text-emerald-600"
                            : "bg-rose-100 text-rose-600"
                        }`}
                      >
                        {React.createElement(icon, { size: 16 })}
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-slate-700 dark:text-slate-200">
                          {title}
                        </h4>
                        <p className="text-[10px] text-slate-400">
                          {isSavings ? "เป้าหมาย:" : "งบประมาณ:"}{" "}
                          {formatCurrency(budget.targetAmount)}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => onDelete(budget.id)}
                      className="text-slate-300 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                  <div className="relative z-10">
                    <div className="flex justify-between text-xs mb-1 font-semibold">
                      <span
                        className={
                          isOverBudget
                            ? "text-red-500"
                            : "text-slate-600 dark:text-slate-300"
                        }
                      >
                        {formatCurrency(currentAmount)}
                      </span>
                      <span className="text-slate-400">
                        {Math.round(percent)}%
                      </span>
                    </div>
                    <div className="h-2.5 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${progressColor} ${
                          isOverBudget ? "animate-pulse" : ""
                        }`}
                        style={{ width: `${percent}%` }}
                      ></div>
                    </div>
                    {isOverBudget && (
                      <p className="text-[10px] text-red-500 mt-1 flex items-center gap-1 font-bold">
                        <AlertCircle size={10} /> เกินงบไป{" "}
                        {formatCurrency(currentAmount - budget.targetAmount)}
                      </p>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

// --- Header Component (Updated with Export) ---
const Header = ({
  userProfile,
  isDarkMode,
  toggleDarkMode,
  onOpenAnalytics,
  onOpenBudgets,
  onOpenRecurring,
  onExport,
}: any) => {
  return (
    <div className="flex items-center justify-between mb-6 pt-2">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center text-3xl border-2 border-white dark:border-slate-700 shadow-sm">
          {userProfile?.avatar || "👤"}
        </div>
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            สวัสดีตอนเช้า ☀️
          </p>
          <h2 className="text-xl font-bold text-slate-800 dark:text-white">
            คุณ{userProfile?.name || "User"}
          </h2>
        </div>
      </div>
      <div className="flex gap-2">
        <button
          onClick={onExport}
          className="w-10 h-10 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-full flex items-center justify-center text-slate-400 dark:text-slate-300 hover:text-green-600 dark:hover:text-green-400 shadow-sm transition-colors"
          title="ส่งออกข้อมูล (CSV)"
        >
          <Download size={18} />
        </button>
        <button
          onClick={onOpenRecurring}
          className="w-10 h-10 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-full flex items-center justify-center text-slate-400 dark:text-slate-300 hover:text-blue-500 dark:hover:text-blue-400 shadow-sm transition-colors"
          title="รายการจ่ายประจำ"
        >
          <Repeat size={18} />
        </button>
        <button
          onClick={onOpenBudgets}
          className="w-10 h-10 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-full flex items-center justify-center text-slate-400 dark:text-slate-300 hover:text-rose-500 dark:hover:text-rose-400 shadow-sm transition-colors"
          title="ตั้งงบประมาณ"
        >
          <Target size={18} />
        </button>
        <button
          onClick={onOpenAnalytics}
          className="w-10 h-10 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-full flex items-center justify-center text-slate-400 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 shadow-sm transition-colors"
          title="ดูสรุปผล"
        >
          <PieChart size={18} />
        </button>
        <button
          onClick={toggleDarkMode}
          className="w-10 h-10 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-full flex items-center justify-center text-slate-400 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 shadow-sm transition-colors"
        >
          {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </div>
  );
};

// --- Analytics, Onboarding, ManageAccounts, NetWorthCard components remain the same ---

const AnalyticsDashboard = ({ isOpen, onClose, transactions }: any) => {
  if (!isOpen) return null;

  // 1. Calculate Income vs Expense
  const totalIncome = transactions
    .filter((t: any) => t.amount > 0 && t.categoryId !== "transfer")
    .reduce((sum: number, t: any) => sum + t.amount, 0);

  const totalExpense = Math.abs(
    transactions
      .filter((t: any) => t.amount < 0 && t.categoryId !== "transfer")
      .reduce((sum: number, t: any) => sum + t.amount, 0)
  );

  const maxVal = Math.max(totalIncome, totalExpense) || 1;

  // 2. Calculate Expense by Category (Pie Chart & Top Spenders)
  const expenseByCategory: any = {};
  transactions
    .filter((t: any) => t.amount < 0 && t.categoryId !== "transfer")
    .forEach((t: any) => {
      const catId = t.categoryId || "other_exp";
      expenseByCategory[catId] =
        (expenseByCategory[catId] || 0) + Math.abs(t.amount);
    });

  const pieData = Object.keys(expenseByCategory)
    .map((catId) => {
      const category =
        CATEGORIES.expense.find((c) => c.id === catId) ||
        CATEGORIES.expense.find((c) => c.id === "other_exp");
      return {
        id: catId,
        name: category?.name,
        value: expenseByCategory[catId],
        color: category?.hex,
        icon: category?.icon,
      };
    })
    .sort((a, b) => b.value - a.value);

  const totalPieValue = pieData.reduce((sum, item) => sum + item.value, 0) || 1;
  let cumulativePercent = 0;

  const slices = pieData.map((slice) => {
    const startPercent = cumulativePercent;
    const slicePercent = slice.value / totalPieValue;
    cumulativePercent += slicePercent;
    const endPercent = cumulativePercent;

    const [startX, startY] = getCoordinatesForPercent(startPercent);
    const [endX, endY] = getCoordinatesForPercent(endPercent);
    const largeArcFlag = slicePercent > 0.5 ? 1 : 0;

    const pathData = [
      `M 0 0`,
      `L ${startX} ${startY}`,
      `A 1 1 0 ${largeArcFlag} 1 ${endX} ${endY}`,
      `L 0 0`,
    ].join(" ");

    return { ...slice, pathData };
  });

  // 3. Calculate Expense Last 7 Days (Bar Chart)
  const getLast7Days = () => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateKey = getLocalDateKey(d);
      const dayName = d.toLocaleDateString("th-TH", { weekday: "short" });
      days.push({ date: dateKey, dayName, expense: 0 });
    }
    return days;
  };

  const weeklyData = getLast7Days();
  transactions.forEach((t: any) => {
    if (!t.date) return;
    const tDateObj = new Date(t.date);
    const tDateKey = getLocalDateKey(tDateObj);
    const dayData = weeklyData.find((d) => d.date === tDateKey);
    if (dayData && t.amount < 0 && t.categoryId !== "transfer") {
      dayData.expense += Math.abs(t.amount);
    }
  });

  const maxDailyExpense = Math.max(...weeklyData.map((d) => d.expense), 100);

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 w-full max-w-md p-6 rounded-t-3xl sm:rounded-3xl h-[90vh] sm:h-[85vh] overflow-hidden flex flex-col shadow-2xl">
        <div className="flex justify-between items-center mb-6 shrink-0">
          <h3 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
            <PieChart size={24} className="text-indigo-600" /> สรุปผลการเงิน
          </h3>
          <button
            onClick={onClose}
            className="bg-slate-100 dark:bg-slate-800 p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400"
          >
            <X size={20} />
          </button>
        </div>

        <div className="overflow-y-auto pr-1 pb-10 space-y-8 hide-scrollbar">
          {/* 1. Income vs Expense Bar */}
          <div className="bg-slate-50 dark:bg-slate-800/50 p-5 rounded-2xl border border-slate-100 dark:border-slate-800">
            <h4 className="text-sm font-bold text-slate-500 dark:text-slate-400 mb-4 uppercase tracking-wider">
              รายรับ vs รายจ่าย (ทั้งหมด)
            </h4>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">
                    รายรับ
                  </span>
                  <span className="font-bold text-emerald-600">
                    +{formatCurrency(totalIncome)}
                  </span>
                </div>
                <div className="h-3 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 rounded-full"
                    style={{ width: `${(totalIncome / maxVal) * 100}%` }}
                  ></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">
                    รายจ่าย
                  </span>
                  <span className="font-bold text-red-500">
                    -{formatCurrency(totalExpense)}
                  </span>
                </div>
                <div className="h-3 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-red-500 rounded-full"
                    style={{ width: `${(totalExpense / maxVal) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Weekly Expense Bar Chart */}
          <div>
            <div className="flex items-center gap-2 mb-4 justify-center">
              <Calendar size={16} className="text-slate-400" />
              <h4 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                รายจ่าย 7 วันล่าสุด
              </h4>
            </div>

            <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm h-48 flex items-end justify-between gap-2">
              {weeklyData.map((day, index) => {
                const heightPercent =
                  day.expense > 0
                    ? Math.max((day.expense / maxDailyExpense) * 100, 4)
                    : 0;
                return (
                  <div
                    key={index}
                    className="flex-1 flex flex-col items-center gap-1 group relative h-full justify-end"
                  >
                    {day.expense > 0 && (
                      <div className="absolute bottom-full mb-1 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-800 text-white text-[10px] px-2 py-1 rounded whitespace-nowrap z-10 pointer-events-none">
                        {formatCurrency(day.expense)}
                      </div>
                    )}
                    <div className="w-full relative flex items-end h-full">
                      {day.expense > 0 ? (
                        <div
                          className="w-full bg-red-400 dark:bg-red-500 rounded-t-md relative transition-all group-hover:bg-red-500 dark:group-hover:bg-red-400"
                          style={{ height: `${heightPercent}%` }}
                        ></div>
                      ) : (
                        <div className="w-full h-[2px] bg-slate-100 dark:bg-slate-700 rounded-full"></div>
                      )}
                    </div>
                    <span className="text-[10px] text-slate-400 font-medium h-4">
                      {day.dayName}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 3. Expense Pie Chart + Top Spenders */}
          {pieData.length > 0 ? (
            <div>
              <h4 className="text-sm font-bold text-slate-500 dark:text-slate-400 mb-6 uppercase tracking-wider text-center">
                สัดส่วนค่าใช้จ่าย
              </h4>
              <div className="flex justify-center mb-10 relative">
                <svg
                  viewBox="-1.2 -1.2 2.4 2.4"
                  className="w-56 h-56 transform -rotate-90"
                >
                  {slices.map((slice, i) => (
                    <path
                      key={i}
                      d={slice.pathData}
                      fill={slice.color}
                      stroke="white"
                      strokeWidth="0.05"
                      className="hover:opacity-90 transition-opacity dark:stroke-slate-900"
                    />
                  ))}
                  <circle
                    cx="0"
                    cy="0"
                    r="0.6"
                    fill="currentColor"
                    className="text-white dark:text-slate-900"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="text-center">
                    <p className="text-xs text-slate-400">รวมจ่าย</p>
                    <p className="text-lg font-bold text-slate-800 dark:text-white">
                      {formatCurrency(totalExpense)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Top Spenders Ranking List */}
              <div>
                <div className="flex items-center gap-2 mb-4 justify-center">
                  <Trophy size={16} className="text-yellow-500" />
                  <h4 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    อันดับใช้จ่ายสูงสุด
                  </h4>
                </div>
                <div className="space-y-3">
                  {pieData.map((item, index) => {
                    const percent = (item.value / totalPieValue) * 100;
                    // Rank Colors
                    const rankColor =
                      index === 0
                        ? "bg-yellow-100 text-yellow-600 border-yellow-200"
                        : index === 1
                        ? "bg-slate-100 text-slate-600 border-slate-200"
                        : index === 2
                        ? "bg-orange-100 text-orange-700 border-orange-200"
                        : "bg-slate-50 text-slate-400 border-transparent";

                    return (
                      <div key={item.id} className="relative group">
                        <div className="absolute inset-0 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 overflow-hidden">
                          <div
                            className="h-full opacity-10 dark:opacity-20 transition-all duration-1000 ease-out"
                            style={{
                              width: `${percent}%`,
                              backgroundColor: item.color,
                            }}
                          ></div>
                        </div>

                        <div className="relative flex items-center justify-between p-3 z-10">
                          <div className="flex items-center gap-3">
                            <div
                              className={`flex items-center justify-center w-6 h-6 rounded-full font-bold text-xs border ${rankColor} dark:border-opacity-10 dark:bg-opacity-20`}
                            >
                              {index + 1}
                            </div>
                            <div
                              className="p-1.5 rounded-lg"
                              style={{ backgroundColor: `${item.color}20` }}
                            >
                              {item.icon && (
                                <item.icon
                                  size={18}
                                  style={{ color: item.color }}
                                />
                              )}
                            </div>
                            <div>
                              <p className="font-bold text-sm text-slate-700 dark:text-slate-200">
                                {item.name}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-slate-700 dark:text-white">
                              {formatCurrency(item.value)}
                            </p>
                            <p className="text-[10px] text-slate-400">
                              {percent.toFixed(1)}%
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-10 text-slate-400">
              <PieChart size={48} className="mx-auto mb-3 opacity-20" />
              <p>ยังไม่มีข้อมูลรายจ่าย</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const Onboarding = ({ onComplete }: any) => {
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState("👨‍💼");
  const [accounts, setAccounts] = useState([
    { id: 1, name: "เงินสด", type: "cash", balance: 0 },
    { id: 2, name: "KBank หลัก", type: "bank", balance: 0 },
    { id: 3, name: "พอร์ตลงทุน", type: "investment", balance: 0 },
    { id: 4, name: "TrueMoney", type: "wallet", balance: 0 },
  ]);

  const handleAddAccount = () => {
    const newId =
      accounts.length > 0 ? Math.max(...accounts.map((a) => a.id)) + 1 : 1;
    setAccounts([
      ...accounts,
      { id: newId, name: "", type: "bank", balance: 0 },
    ]);
  };

  const updateAccount = (id: any, field: any, value: any) => {
    setAccounts(
      accounts.map((acc) => (acc.id === id ? { ...acc, [field]: value } : acc))
    );
  };

  const removeAccount = (id: any) => {
    if (accounts.length > 1) {
      setAccounts(accounts.filter((acc) => acc.id !== id));
    }
  };

  const finishSetup = () => {
    if (!name) return alert("กรุณาระบุชื่อของคุณ");
    const validAccounts = accounts.filter((a) => a.name.trim() !== "");
    if (validAccounts.length === 0)
      return alert("กรุณาเพิ่มบัญชีอย่างน้อย 1 บัญชี");

    onComplete({ name, avatar }, validAccounts);
  };

  return (
    <div className="fixed inset-0 bg-white dark:bg-slate-950 z-50 flex flex-col items-center justify-center p-6 animate-in fade-in duration-500 overflow-y-auto">
      <div className="max-w-md w-full my-auto">
        {step === 1 && (
          <div className="text-center space-y-6">
            <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <Sparkles className="text-emerald-600 dark:text-emerald-400 w-10 h-10" />
            </div>
            <h1 className="text-2xl font-bold text-slate-800 dark:text-white">
              ยินดีต้อนรับ!
            </h1>
            <p className="text-slate-500 dark:text-slate-400">
              มาทำความรู้จักกันหน่อย คุณชื่ออะไรครับ?
            </p>

            <div className="flex justify-center gap-4 mb-4 flex-wrap">
              {["👨‍💼", "👩‍💼", "🧑‍💻", "🦸‍♂️", "🦸‍♀️", "🐶", "🐱"].map((emoji) => (
                <button
                  key={emoji}
                  onClick={() => setAvatar(emoji)}
                  className={`text-3xl p-3 rounded-full transition-all ${
                    avatar === emoji
                      ? "bg-emerald-100 dark:bg-emerald-900/50 scale-110 ring-2 ring-emerald-500"
                      : "bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700"
                  }`}
                >
                  {emoji}
                </button>
              ))}
            </div>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="ชื่อของคุณ (เช่น 'ต้นกล้า')"
              className="w-full p-4 text-center text-lg border-2 border-slate-200 dark:border-slate-700 rounded-2xl focus:border-emerald-500 focus:outline-none bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
            />

            <button
              onClick={() => name && setStep(2)}
              className="w-full bg-slate-900 dark:bg-emerald-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-emerald-600 dark:hover:bg-emerald-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={!name}
            >
              ถัดไป
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-xl font-bold text-slate-800 dark:text-white">
                ตั้งค่ากระเป๋าเงินของคุณ
              </h2>
              <p className="text-slate-500 dark:text-slate-400 text-sm">
                คุณมีทรัพย์สินอยู่ที่ไหนบ้าง? ระบุยอดเงินเริ่มต้นได้เลย
              </p>
            </div>

            <div className="space-y-3 max-h-[50vh] overflow-y-auto pr-2">
              {accounts.map((acc) => (
                <div
                  key={acc.id}
                  className="p-4 border border-slate-200 dark:border-slate-700 rounded-xl relative group bg-slate-50 dark:bg-slate-900"
                >
                  <button
                    onClick={() => removeAccount(acc.id)}
                    className="absolute top-2 right-2 text-slate-300 hover:text-red-500 p-1"
                  >
                    <X size={16} />
                  </button>

                  <div className="grid grid-cols-1 gap-3">
                    <input
                      type="text"
                      placeholder="ชื่อบัญชี"
                      value={acc.name}
                      onChange={(e) =>
                        updateAccount(acc.id, "name", e.target.value)
                      }
                      className="w-full p-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-semibold text-slate-900 dark:text-white"
                    />
                    <div className="flex gap-2">
                      <select
                        value={acc.type}
                        onChange={(e) =>
                          updateAccount(acc.id, "type", e.target.value)
                        }
                        className="p-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-lg text-sm flex-1 text-slate-900 dark:text-white"
                      >
                        <option value="bank">ธนาคาร</option>
                        <option value="cash">เงินสด</option>
                        <option value="investment">ลงทุน</option>
                        <option value="wallet">e-Wallet</option>
                      </select>
                      <input
                        type="number"
                        placeholder="ยอดเริ่มต้น"
                        value={acc.balance || ""}
                        onChange={(e) =>
                          updateAccount(
                            acc.id,
                            "balance",
                            parseFloat(e.target.value) || 0
                          )
                        }
                        className="w-full p-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-lg text-sm flex-1 text-slate-900 dark:text-white"
                      />
                    </div>
                  </div>
                </div>
              ))}
              <button
                onClick={handleAddAccount}
                className="w-full py-3 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl text-slate-500 dark:text-slate-400 font-medium hover:border-emerald-500 hover:text-emerald-600 transition-colors flex items-center justify-center gap-2"
              >
                <Plus size={18} /> เพิ่มบัญชีอีก
              </button>
            </div>

            <button
              onClick={finishSetup}
              className="w-full bg-emerald-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-200 dark:shadow-none"
            >
              เริ่มใช้งาน
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const ManageAccounts = ({
  isOpen,
  onClose,
  accounts,
  onUpdate,
  onDelete,
  onAdd,
}: any) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 w-full max-w-md p-6 rounded-t-3xl sm:rounded-3xl h-[85vh] sm:h-auto overflow-hidden flex flex-col shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
            <Settings size={20} className="text-emerald-600" />{" "}
            จัดการกระเป๋าเงิน
          </h3>
          <button
            onClick={onClose}
            className="bg-slate-100 dark:bg-slate-800 p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-4 overflow-y-auto flex-1 pb-4 pr-1">
          {accounts.map((acc: any) => (
            <div
              key={acc.id}
              className="p-4 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800/50"
            >
              <div className="flex justify-between items-start mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 bg-white dark:bg-slate-800 px-2 py-1 rounded border border-slate-200 dark:border-slate-700">
                  {acc.type}
                </span>
                {accounts.length > 1 && (
                  <button
                    onClick={() => onDelete(acc.id)}
                    className="text-slate-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>

              <div className="grid gap-3">
                <div>
                  <label className="text-[10px] text-slate-400 mb-1 block">
                    ชื่อบัญชี
                  </label>
                  <input
                    type="text"
                    value={acc.name}
                    onChange={(e) => onUpdate(acc.id, "name", e.target.value)}
                    className="w-full p-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-semibold text-slate-900 dark:text-white"
                  />
                </div>
                <div className="flex gap-2">
                  <div className="flex-1">
                    <label className="text-[10px] text-slate-400 mb-1 block">
                      ประเภท
                    </label>
                    <select
                      value={acc.type}
                      onChange={(e) => onUpdate(acc.id, "type", e.target.value)}
                      className="w-full p-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-lg text-sm text-slate-900 dark:text-white"
                    >
                      <option value="bank">ธนาคาร</option>
                      <option value="cash">เงินสด</option>
                      <option value="investment">ลงทุน</option>
                      <option value="wallet">e-Wallet</option>
                    </select>
                  </div>
                  <div className="flex-1">
                    <label className="text-[10px] text-slate-400 mb-1 block">
                      ยอดเริ่มต้น (ยอดยกมา)
                    </label>
                    <input
                      type="number"
                      value={acc.balance}
                      onChange={(e) =>
                        onUpdate(
                          acc.id,
                          "balance",
                          parseFloat(e.target.value) || 0
                        )
                      }
                      className="w-full p-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-lg text-sm text-slate-900 dark:text-white"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}

          <button
            onClick={onAdd}
            className="w-full py-4 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl text-slate-500 dark:text-slate-400 font-bold hover:border-emerald-500 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/10 transition-colors flex items-center justify-center gap-2"
          >
            <Plus size={20} /> เพิ่มบัญชีใหม่
          </button>
        </div>

        <button
          onClick={onClose}
          className="w-full bg-slate-900 dark:bg-emerald-600 text-white font-bold py-3 rounded-xl mt-4"
        >
          เสร็จสิ้น
        </button>
      </div>
    </div>
  );
};

const NetWorthCard = ({ accounts, transactions }: any) => {
  const calculateTotal = () => {
    let totalInitial = accounts.reduce(
      (sum: number, acc: any) => sum + (acc.balance || 0),
      0
    );
    let totalTransactions = transactions.reduce(
      (sum: number, t: any) => sum + t.amount,
      0
    );
    return totalInitial + totalTransactions;
  };

  const total = calculateTotal();

  return (
    <div className="relative overflow-hidden bg-slate-900 dark:bg-black rounded-3xl p-6 shadow-xl shadow-slate-200 dark:shadow-none text-white mb-6 border border-transparent dark:border-slate-800">
      <div className="absolute top-0 right-0 -mr-8 -mt-8 w-40 h-40 rounded-full bg-emerald-500 opacity-20 blur-2xl"></div>

      <div className="relative z-10">
        <h4 className="text-slate-400 text-sm font-medium mb-1 flex items-center gap-2">
          <Landmark size={14} /> ความมั่งคั่งสุทธิ (Net Worth)
        </h4>
        <h1 className="text-4xl font-bold tracking-tight text-white">
          {formatCurrency(total)}
        </h1>
        <div className="mt-4 flex gap-2">
          <span className="bg-emerald-500/20 text-emerald-300 text-xs px-2 py-1 rounded-lg border border-emerald-500/30">
            + Wealth Growing
          </span>
        </div>
      </div>
    </div>
  );
};

const AccountList = ({ accounts, transactions, onManage }: any) => {
  const getAccountBalance = (acc: any) => {
    const accTransactions = transactions.filter(
      (t: any) => t.accountId === acc.id
    );
    const txTotal = accTransactions.reduce(
      (sum: number, t: any) => sum + t.amount,
      0
    );
    return (acc.balance || 0) + txTotal;
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "bank":
        return <Landmark size={18} />;
      case "investment":
        return <TrendingUp size={18} />;
      case "cash":
        return <Coins size={18} />;
      default:
        return <Wallet size={18} />;
    }
  };

  const getColor = (type: string) => {
    switch (type) {
      case "bank":
        return "bg-blue-600 dark:bg-blue-700";
      case "investment":
        return "bg-purple-600 dark:bg-purple-700";
      case "cash":
        return "bg-emerald-600 dark:bg-emerald-700";
      case "wallet":
        return "bg-orange-500 dark:bg-orange-600";
      default:
        return "bg-slate-600 dark:bg-slate-700";
    }
  };

  return (
    <div className="mb-6">
      <div className="flex justify-between items-center mb-3 px-1">
        <h3 className="font-bold text-slate-800 dark:text-white">
          กระเป๋าเงินของคุณ
        </h3>
        <button
          onClick={onManage}
          className="text-xs text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-900/30 px-3 py-1.5 rounded-full hover:bg-emerald-100 dark:hover:bg-emerald-900/50 transition-colors"
        >
          จัดการ
        </button>
      </div>
      <div className="flex gap-3 overflow-x-auto pb-4 snap-x hide-scrollbar">
        {accounts.map((acc: any) => (
          <div
            key={acc.id}
            className={`min-w-[160px] p-4 rounded-2xl shadow-md text-white snap-center flex flex-col justify-between h-28 ${getColor(
              acc.type
            )}`}
          >
            <div className="flex justify-between items-start opacity-80">
              {getIcon(acc.type)}
              <span className="text-[10px] uppercase tracking-wider border border-white/20 px-1.5 rounded">
                {acc.type}
              </span>
            </div>
            <div>
              <p className="text-xs opacity-90 truncate">{acc.name}</p>
              <p className="font-bold text-lg">
                {formatCurrency(getAccountBalance(acc))}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const GeminiAdvisor = ({ transactions, accounts }: any) => {
  const [advice, setAdvice] = useState("");
  const [loading, setLoading] = useState(false);
  const [showAdvice, setShowAdvice] = useState(false);

  const generateAdvice = async () => {
    if (transactions.length === 0 && accounts.length === 0) return;

    setLoading(true);
    setShowAdvice(true);

    // Prepare data summary
    const accountSummaries = accounts
      .map((acc: any) => {
        const txTotal = transactions
          .filter((t: any) => t.accountId === acc.id)
          .reduce((sum: number, t: any) => sum + t.amount, 0);
        const currentBal = (acc.balance || 0) + txTotal;
        return `${acc.name} (${acc.type}): ${currentBal} บาท`;
      })
      .join(", ");

    const recentTx = transactions
      .slice(0, 5)
      .map((t: any) => {
        // Find category name if exists
        let catName = "";
        if (t.categoryId) {
          const allCats = [...CATEGORIES.expense, ...CATEGORIES.income];
          const cat = allCats.find((c) => c.id === t.categoryId);
          if (cat) catName = `[${cat.name}]`;
        }
        return `- ${catName} ${t.text} (${
          t.amount > 0 ? "รายรับ" : "รายจ่าย"
        }): ${t.amount} บาท`;
      })
      .join("\n");

    const prompt = `
      วิเคราะห์สุขภาพการเงินให้หน่อย:
      สถานะบัญชีปัจจุบัน: ${accountSummaries}
      รายการล่าสุด:
      ${recentTx}

      ขอ 3 คำแนะนำสั้นๆ เพื่อการออมที่ดีขึ้น ตอบเป็นภาษาไทย เป็นกันเอง
    `;

    try {
      const apiKey = "";
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
        }
      );

      const data = await response.json();
      const text =
        data.candidates?.[0]?.content?.parts?.[0]?.text ||
        "ระบบไม่สามารถวิเคราะห์ได้";
      setAdvice(text);
    } catch (err) {
      setAdvice("เกิดข้อผิดพลาดในการเชื่อมต่อ AI");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mb-8">
      <button
        onClick={generateAdvice}
        disabled={loading}
        className="w-full bg-gradient-to-r from-indigo-50 to-purple-50 hover:from-indigo-100 hover:to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 dark:hover:from-indigo-900/50 dark:hover:to-purple-900/50 text-indigo-700 dark:text-indigo-300 font-semibold py-3 px-4 rounded-xl border border-indigo-100 dark:border-indigo-800 shadow-sm transition-all flex items-center justify-center gap-2 mb-4 disabled:opacity-70"
      >
        {loading ? (
          <Loader2 className="animate-spin" />
        ) : (
          <Sparkles className="text-indigo-500 dark:text-indigo-400" />
        )}
        {loading ? "AI กำลังคิด..." : "ขอคำแนะนำการเงินจาก AI"}
      </button>

      {showAdvice && advice && !loading && (
        <div className="relative bg-white dark:bg-slate-800 border border-indigo-100 dark:border-indigo-900 p-5 rounded-2xl shadow-lg animate-in slide-in-from-bottom-2">
          <button
            onClick={() => setShowAdvice(false)}
            className="absolute top-2 right-2 text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 p-1.5 rounded-full hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
          >
            <X size={16} />
          </button>
          <div className="flex items-start gap-3 pt-1">
            <div className="bg-indigo-100 dark:bg-indigo-900/50 p-2 rounded-lg min-w-max">
              <Sparkles
                size={16}
                className="text-indigo-600 dark:text-indigo-400"
              />
            </div>
            <div>
              <h4 className="font-bold text-slate-800 dark:text-white mb-1">
                คำแนะนำจาก Gemini
              </h4>
              <div className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed whitespace-pre-line">
                {advice}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const TransactionList = ({
  transactions,
  deleteTransaction,
  onEdit,
  accounts,
}: any) => {
  return (
    <div className="mb-24">
      <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4 px-1">
        รายการเคลื่อนไหว
      </h3>
      {transactions.length === 0 ? (
        <div className="text-center py-8 opacity-50 dark:text-slate-400">
          <p>ยังไม่มีรายการใหม่</p>
        </div>
      ) : (
        <ul className="space-y-3">
          {transactions.map((t: any) => {
            const isExpense = t.amount < 0;
            const isTransfer =
              t.text.startsWith("โอนไป") || t.text.startsWith("รับโอนจาก");
            const accountName =
              accounts.find((a: any) => a.id === Number(t.accountId))?.name ||
              "Unknown";

            // UI Color Logic
            let amountColor = isExpense
              ? "text-slate-800 dark:text-slate-100"
              : "text-emerald-600 dark:text-emerald-400";
            let iconBg = isExpense
              ? "bg-red-50 dark:bg-red-900/20 text-red-500 dark:text-red-400"
              : "bg-green-50 dark:bg-green-900/20 text-green-500 dark:text-green-400";
            let Icon = isExpense ? ArrowDownRight : ArrowUpRight;

            // Find category data
            let CategoryIcon = Icon;

            if (t.categoryId) {
              const allCats = [...CATEGORIES.expense, ...CATEGORIES.income];
              const cat = allCats.find((c) => c.id === t.categoryId);
              if (cat) {
                CategoryIcon = cat.icon;
              }
            }

            if (isTransfer) {
              amountColor = "text-blue-600 dark:text-blue-400";
              iconBg =
                "bg-blue-50 dark:bg-blue-900/20 text-blue-500 dark:text-blue-400";
              CategoryIcon = ArrowRightLeft;
            }

            return (
              <li
                key={t.id}
                className="bg-white dark:bg-slate-800 p-4 rounded-2xl flex justify-between items-center shadow-sm border border-slate-100 dark:border-slate-700"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`p-2.5 rounded-full ${iconBg} flex items-center justify-center`}
                  >
                    <CategoryIcon size={20} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-700 dark:text-slate-200">
                      {t.text}
                    </p>
                    <p className="text-xs text-slate-400 dark:text-slate-500 flex items-center gap-1">
                      <Wallet size={10} /> {accountName}
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <p className={`font-bold ${amountColor}`}>
                    {t.amount > 0 ? "+" : ""}
                    {formatCurrency(t.amount)}
                  </p>
                  <div className="flex gap-2 mt-1">
                    <button
                      onClick={() => onEdit(t)}
                      className="text-slate-400 hover:text-blue-500 p-1 rounded-full hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                      title="แก้ไข"
                    >
                      <Edit2 size={14} />
                    </button>
                    <button
                      onClick={() => deleteTransaction(t.id)}
                      className="text-slate-400 hover:text-red-500 p-1 rounded-full hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                      title="ลบ"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

const AddTransaction = ({
  isOpen,
  onClose,
  addTransaction,
  updateTransaction,
  accounts,
  editTx,
}: any) => {
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [accountId, setAccountId] = useState(accounts[0]?.id || "");
  const [toAccountId, setToAccountId] = useState(
    accounts.length > 1 ? accounts[1].id : ""
  );
  const [categoryId, setCategoryId] = useState("");

  // Effect to populate form when editing
  useEffect(() => {
    if (editTx) {
      setText(editTx.text);
      setAmount(Math.abs(editTx.amount).toString());
      setAccountId(editTx.accountId);
      setCategoryId(editTx.categoryId || ""); // Load category

      if (editTx.amount < 0) setType("expense");
      else setType("income");

      if (
        editTx.text.startsWith("โอนไป") ||
        editTx.text.startsWith("รับโอนจาก")
      ) {
        // Editing transfers logic...
      }
    } else {
      // Reset defaults
      setText("");
      setAmount("");
      setType("expense");
      setCategoryId("");
      if (accounts.length > 0) setAccountId(accounts[0].id);
    }
  }, [editTx, isOpen, accounts]);

  // Init account IDs
  useEffect(() => {
    if (!editTx && accounts.length > 0 && !accountId) {
      setAccountId(accounts[0].id);
    }
    if (!editTx && accounts.length > 1 && !toAccountId) {
      const diff = accounts.find((a: any) => a.id !== accounts[0].id);
      if (diff) setToAccountId(diff.id);
    }
  }, [accounts, accountId, toAccountId, editTx]);

  if (!isOpen) return null;

  const handleCategorySelect = (cat: any) => {
    setCategoryId(cat.id);
    if (!text) setText(cat.name); // Auto-fill text if empty
  };

  const onSubmit = (e: any) => {
    e.preventDefault();
    if (!amount) return;

    const numAmount = Math.abs(Number(amount));
    const timestamp = new Date().toISOString();
    const randomId = () => Math.floor(Math.random() * 100000000);

    // --- UPDATE MODE ---
    if (editTx) {
      const finalAmount = type === "expense" ? -numAmount : numAmount;
      const updatedTx = {
        ...editTx,
        text,
        amount: finalAmount,
        accountId: Number(accountId),
        categoryId,
      };
      updateTransaction(updatedTx);
      onClose();
      return;
    }

    // --- CREATE MODE ---
    if (type === "transfer") {
      if (accountId === toAccountId)
        return alert("บัญชีต้นทางและปลายทางต้องไม่เหมือนกัน");
      if (!accountId || !toAccountId) return;

      const fromAccName = accounts.find(
        (a: any) => a.id === Number(accountId)
      )?.name;
      const toAccName = accounts.find(
        (a: any) => a.id === Number(toAccountId)
      )?.name;

      const withdrawal = {
        id: randomId(),
        text: `โอนไป ${toAccName}`,
        amount: -numAmount,
        accountId: Number(accountId),
        date: timestamp,
        categoryId: "transfer",
      };

      const deposit = {
        id: randomId() + 1,
        text: `รับโอนจาก ${fromAccName}`,
        amount: numAmount,
        accountId: Number(toAccountId),
        date: timestamp,
        categoryId: "transfer",
      };

      addTransaction([withdrawal, deposit]);
    } else {
      if (!text || !accountId) return;
      const finalAmount = type === "expense" ? -numAmount : numAmount;

      addTransaction({
        id: randomId(),
        text,
        amount: finalAmount,
        accountId: Number(accountId),
        date: timestamp,
        categoryId,
      });
    }

    setText("");
    setAmount("");
    setCategoryId("");
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-40 flex items-end sm:items-center justify-center animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 w-full max-w-md p-6 rounded-t-3xl sm:rounded-3xl animate-in slide-in-from-bottom-10 shadow-2xl border-t border-slate-100 dark:border-slate-800 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-slate-800 dark:text-white">
            {editTx ? "แก้ไขรายการ" : "ทำรายการใหม่"}
          </h3>
          <button
            onClick={onClose}
            className="bg-slate-100 dark:bg-slate-800 p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => setType("expense")}
              className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all ${
                type === "expense"
                  ? "bg-white dark:bg-slate-700 text-red-600 dark:text-red-400 shadow-sm"
                  : "text-slate-500 dark:text-slate-400"
              }`}
            >
              รายจ่าย
            </button>
            <button
              type="button"
              onClick={() => setType("income")}
              className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all ${
                type === "income"
                  ? "bg-white dark:bg-slate-700 text-emerald-600 dark:text-emerald-400 shadow-sm"
                  : "text-slate-500 dark:text-slate-400"
              }`}
            >
              รายรับ
            </button>
            {!editTx && (
              <button
                type="button"
                onClick={() => setType("transfer")}
                className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all ${
                  type === "transfer"
                    ? "bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-sm"
                    : "text-slate-500 dark:text-slate-400"
                }`}
              >
                โอนเงิน
              </button>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
              จำนวนเงิน
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              autoFocus={!editTx}
              className="w-full text-4xl font-bold text-slate-800 dark:text-white placeholder:text-slate-200 dark:placeholder:text-slate-700 focus:outline-none py-2 bg-transparent"
            />
          </div>

          {/* Category Grid */}
          {type !== "transfer" && (
            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                เลือกหมวดหมู่
              </label>
              <div className="grid grid-cols-5 gap-2">
                {CATEGORIES[type].map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleCategorySelect(cat)}
                    className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all ${
                      categoryId === cat.id
                        ? "bg-slate-800 text-white dark:bg-white dark:text-slate-900 scale-105 shadow-md"
                        : "bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700"
                    }`}
                  >
                    <cat.icon size={20} className="mb-1" />
                    <span className="text-[10px] truncate w-full text-center">
                      {cat.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {type === "transfer" && !editTx ? (
            <div className="grid grid-cols-2 gap-4 relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 p-1.5 rounded-full z-10 text-slate-400">
                <ArrowRightLeft size={16} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                  จากบัญชี
                </label>
                <select
                  value={accountId}
                  onChange={(e) => setAccountId(e.target.value)}
                  className="w-full p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border-transparent focus:bg-white dark:focus:bg-slate-700 text-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500 transition-all"
                >
                  {accounts.map((acc: any) => (
                    <option
                      key={acc.id}
                      value={acc.id}
                      disabled={acc.id === Number(toAccountId)}
                    >
                      {acc.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                  ไปยังบัญชี
                </label>
                <select
                  value={toAccountId}
                  onChange={(e) => setToAccountId(e.target.value)}
                  className="w-full p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border-transparent focus:bg-white dark:focus:bg-slate-700 text-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500 transition-all"
                >
                  {accounts.map((acc: any) => (
                    <option
                      key={acc.id}
                      value={acc.id}
                      disabled={acc.id === Number(accountId)}
                    >
                      {acc.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                  รายการ
                </label>
                <input
                  type="text"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="เช่น ค่าข้าว"
                  className="w-full p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border-transparent focus:bg-white dark:focus:bg-slate-700 text-slate-800 dark:text-white focus:ring-2 focus:ring-emerald-500 transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                  ตัดจากบัญชี
                </label>
                <select
                  value={accountId}
                  onChange={(e) => setAccountId(e.target.value)}
                  className="w-full p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border-transparent focus:bg-white dark:focus:bg-slate-700 text-slate-800 dark:text-white focus:ring-2 focus:ring-emerald-500 transition-all"
                >
                  {accounts.map((acc: any) => (
                    <option key={acc.id} value={acc.id}>
                      {acc.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          <button className="w-full bg-slate-900 dark:bg-emerald-600 text-white font-bold py-4 rounded-xl shadow-lg mt-4 flex justify-center items-center gap-2 hover:bg-emerald-600 dark:hover:bg-emerald-700 transition-colors">
            <Check size={20} /> {editTx ? "บันทึกการแก้ไข" : "ยืนยัน"}
          </button>
        </form>
      </div>
    </div>
  );
};

const App = () => {
  // State Initialization
  const [isSetup, setIsSetup] = useState(
    () => !!localStorage.getItem("expense_tracker_profile")
  );
  const [userProfile, setUserProfile] = useState(() => {
    return JSON.parse(
      localStorage.getItem("expense_tracker_profile") || "null"
    );
  });
  const [accounts, setAccounts] = useState(() => {
    return JSON.parse(localStorage.getItem("expense_tracker_accounts") || "[]");
  });
  const [transactions, setTransactions] = useState(() => {
    return JSON.parse(
      localStorage.getItem("expense_tracker_transactions") || "[]"
    );
  });
  const [budgets, setBudgets] = useState(() => {
    return JSON.parse(localStorage.getItem("expense_tracker_budgets") || "[]");
  });
  const [recurring, setRecurring] = useState(() => {
    return JSON.parse(
      localStorage.getItem("expense_tracker_recurring") || "[]"
    );
  });
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem("expense_tracker_dark_mode");
    return saved ? JSON.parse(saved) : false;
  });

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isManageModalOpen, setIsManageModalOpen] = useState(false);
  const [isAnalyticsOpen, setIsAnalyticsOpen] = useState(false);
  const [isBudgetsOpen, setIsBudgetsOpen] = useState(false);
  const [isRecurringOpen, setIsRecurringOpen] = useState(false); // New state
  const [editingTransaction, setEditingTransaction] = useState(null);

  // Persistence
  useEffect(() => {
    if (userProfile)
      localStorage.setItem(
        "expense_tracker_profile",
        JSON.stringify(userProfile)
      );
    if (accounts.length)
      localStorage.setItem(
        "expense_tracker_accounts",
        JSON.stringify(accounts)
      );
    localStorage.setItem(
      "expense_tracker_transactions",
      JSON.stringify(transactions)
    );
    localStorage.setItem("expense_tracker_budgets", JSON.stringify(budgets));
    localStorage.setItem(
      "expense_tracker_recurring",
      JSON.stringify(recurring)
    );
    localStorage.setItem(
      "expense_tracker_dark_mode",
      JSON.stringify(isDarkMode)
    );
  }, [userProfile, accounts, transactions, budgets, recurring, isDarkMode]);

  // Handlers
  const handleOnboardingComplete = (profile: any, initialAccounts: any) => {
    setUserProfile(profile);
    setAccounts(initialAccounts);
    setIsSetup(true);
  };

  const addTransaction = (newTx: any) => {
    const newItems = Array.isArray(newTx) ? newTx : [newTx];
    setTransactions((prev: any) => [...newItems, ...prev]);
  };

  const updateTransaction = (updatedTx: any) => {
    setTransactions((prev: any) =>
      prev.map((t: any) => (t.id === updatedTx.id ? updatedTx : t))
    );
    setEditingTransaction(null);
  };

  const deleteTransaction = (id: any) => {
    if (window.confirm("คุณแน่ใจหรือไม่ที่จะลบรายการนี้?")) {
      setTransactions(transactions.filter((t: any) => t.id !== id));
    }
  };

  const handleEditClick = (transaction: any) => {
    setEditingTransaction(transaction);
    setIsAddModalOpen(true);
  };

  // Account Management Handlers
  const handleUpdateAccount = (id: any, field: any, value: any) => {
    setAccounts(
      accounts.map((acc: any) =>
        acc.id === id ? { ...acc, [field]: value } : acc
      )
    );
  };

  const handleDeleteAccount = (id: any) => {
    if (accounts.length <= 1) return alert("ต้องมีบัญชีเหลืออย่างน้อย 1 บัญชี");
    if (window.confirm("ยืนยันการลบบัญชีนี้?")) {
      setAccounts(accounts.filter((acc: any) => acc.id !== id));
    }
  };

  const handleAddAccount = () => {
    const newId =
      accounts.length > 0 ? Math.max(...accounts.map((a: any) => a.id)) + 1 : 1;
    setAccounts([
      ...accounts,
      { id: newId, name: "บัญชีใหม่", type: "bank", balance: 0 },
    ]);
  };

  // Budget Handlers
  const handleAddBudget = (newBudget: any) => {
    setBudgets([...budgets, newBudget]);
  };

  const handleDeleteBudget = (id: any) => {
    setBudgets(budgets.filter((b: any) => b.id !== id));
  };

  // Recurring Handlers
  const handleAddRecurring = (item: any) => {
    setRecurring([...recurring, item]);
  };

  const handleDeleteRecurring = (id: any) => {
    setRecurring(recurring.filter((i: any) => i.id !== id));
  };

  const handlePayRecurring = (item: any) => {
    // 1. Add to transactions
    const newTx = {
      id: Date.now(),
      text: item.text,
      amount: -Math.abs(item.amount), // Ensure it's expense
      accountId: item.accountId,
      categoryId: item.categoryId,
      date: new Date().toISOString(),
    };
    addTransaction(newTx);

    // 2. Update lastPaidDate in recurring
    setRecurring(
      recurring.map((r: any) =>
        r.id === item.id ? { ...r, lastPaidDate: new Date().toISOString() } : r
      )
    );
  };

  // Export Data Handler
  const handleExportData = () => {
    const headers = [
      "Date",
      "Time",
      "Description",
      "Amount",
      "Category",
      "Account",
      "Type",
    ];
    const rows = transactions.map((t: any) => {
      const dateObj = new Date(t.date);
      const date = dateObj.toLocaleDateString("th-TH");
      const time = dateObj.toLocaleTimeString("th-TH");

      let catName = "N/A";
      const allCats = [
        ...CATEGORIES.expense,
        ...CATEGORIES.income,
        ...CATEGORIES.transfer,
      ];
      const cat = allCats.find((c) => c.id === t.categoryId);
      if (cat) catName = cat.name;

      const account = accounts.find((a: any) => a.id === t.accountId);
      const accName = account ? account.name : "Unknown";

      const type = t.amount < 0 ? "Expense" : "Income";

      return [
        `"${date}"`,
        `"${time}"`,
        `"${t.text.replace(/"/g, '""')}"`,
        t.amount,
        `"${catName}"`,
        `"${accName}"`,
        `"${type}"`,
      ].join(",");
    });

    const csvContent = "\uFEFF" + [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute(
      "download",
      `expense_tracker_export_${new Date().toISOString().slice(0, 10)}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  // Wrapper for Dark Mode
  return (
    <div
      className={`${isDarkMode ? "dark" : ""} transition-colors duration-300`}
    >
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans text-slate-900 dark:text-slate-100 pb-20 transition-colors duration-300">
        {!isSetup ? (
          <Onboarding onComplete={handleOnboardingComplete} />
        ) : (
          <div className="max-w-md mx-auto p-6">
            <Header
              userProfile={userProfile}
              isDarkMode={isDarkMode}
              toggleDarkMode={toggleDarkMode}
              onOpenAnalytics={() => setIsAnalyticsOpen(true)}
              onOpenBudgets={() => setIsBudgetsOpen(true)}
              onOpenRecurring={() => setIsRecurringOpen(true)}
              onExport={handleExportData}
            />

            <RecurringAlert recurring={recurring} onPay={handlePayRecurring} />

            <NetWorthCard accounts={accounts} transactions={transactions} />

            <AccountList
              accounts={accounts}
              transactions={transactions}
              onManage={() => setIsManageModalOpen(true)}
            />

            <GeminiAdvisor transactions={transactions} accounts={accounts} />

            <TransactionList
              transactions={transactions}
              deleteTransaction={deleteTransaction}
              onEdit={handleEditClick}
              accounts={accounts}
            />
          </div>
        )}

        {/* Floating Action Button */}
        {isSetup && (
          <div className="fixed bottom-6 left-0 right-0 flex justify-center z-30 pointer-events-none">
            <button
              onClick={() => {
                setEditingTransaction(null);
                setIsAddModalOpen(true);
              }}
              className="bg-emerald-600 hover:bg-emerald-700 text-white p-4 rounded-full shadow-2xl shadow-emerald-400/50 dark:shadow-emerald-900/50 transition-transform hover:scale-110 active:scale-95 pointer-events-auto flex items-center gap-2 px-6"
            >
              <Plus size={24} /> <span className="font-bold">เพิ่มรายการ</span>
            </button>
          </div>
        )}

        {/* Modals */}
        <AddTransaction
          isOpen={isAddModalOpen}
          onClose={() => {
            setIsAddModalOpen(false);
            setEditingTransaction(null);
          }}
          addTransaction={addTransaction}
          updateTransaction={updateTransaction}
          accounts={accounts}
          editTx={editingTransaction}
        />

        <ManageAccounts
          isOpen={isManageModalOpen}
          onClose={() => setIsManageModalOpen(false)}
          accounts={accounts}
          onUpdate={handleUpdateAccount}
          onDelete={handleDeleteAccount}
          onAdd={handleAddAccount}
        />

        <ManageBudgets
          isOpen={isBudgetsOpen}
          onClose={() => setIsBudgetsOpen(false)}
          budgets={budgets}
          onAdd={handleAddBudget}
          onDelete={handleDeleteBudget}
          transactions={transactions}
        />

        <ManageRecurring
          isOpen={isRecurringOpen}
          onClose={() => setIsRecurringOpen(false)}
          recurring={recurring}
          onAdd={handleAddRecurring}
          onDelete={handleDeleteRecurring}
          accounts={accounts}
        />

        <AnalyticsDashboard
          isOpen={isAnalyticsOpen}
          onClose={() => setIsAnalyticsOpen(false)}
          transactions={transactions}
        />
      </div>
    </div>
  );
};

export default App;
