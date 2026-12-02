/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Users,
  TrendingUp,
  FileText,
  Calendar,
  Target,
  Percent,
  ArrowUpRight,
  Briefcase,
  Activity,
  Award,
  CheckCircle,
  Clock,
  AlertCircle,
  RefreshCw,
  Search,
  Filter,
  UserCheck2,
  ListFilter,
  FileCheck,
  Receipt
} from 'lucide-react';

export const BusinessDashboard: React.FC = () => {
  // Reactive state for year select
  const [selectedYear, setSelectedYear] = useState<'2026' | '2025' | '2024'>('2026');
  // Reactive state for regional unit selection
  const [selectedRegion, setSelectedRegion] = useState<'chuanzang' | 'sichuan' | 'xizang'>('chuanzang');

  // Mapping of regions to labels and local sales representatives
  const regionInfo = {
    chuanzang: { label: '川藏区域', sales: '郭晓燕' },
    sichuan: { label: '四川区域', sales: '郭晓燕' },
    xizang: { label: '西藏区域', sales: '强巴赤列' }
  };
  // Secondary state for hovering months for Tooltips in chart
  const [hoveredMonth, setHoveredMonth] = useState<number | null>(null);
  // Secondary state for hovering visit months
  const [hoveredVisitMonth, setHoveredVisitMonth] = useState<number | null>(null);
  // State for hovering custom line chart
  const [hoveredLineIndex, setHoveredLineIndex] = useState<number | null>(null);
  // Active segment tabs in customer analytics
  const [activeCustomerSegment, setActiveCustomerSegment] = useState<'all' | 'cooperating' | 'expiry60' | 'expired' | 'testing' | 'closed'>('cooperating');

  // Animation progress ratio (0 to 1) over 1 second when the page mounts
  const [animProgress, setAnimProgress] = useState(0);

  React.useEffect(() => {
    let animationFrameId: number;
    const duration = 1000; // 1 second duration
    const startTime = performance.now();

    const animate = (timestamp: number) => {
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Let's use ease-out quad for smooth motion
      const ease = progress * (2 - progress);
      setAnimProgress(ease);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  // Hardcoded YTD Dashboard core stats partitioned by region
  const regionStats = {
    chuanzang: {
      '2026': {
        signingTarget: 50000000,
        signingActual: 22000000,
        collectionTarget: 45000000,
        collectionActual: 28200000,
        totalCustomers: 248,
        class1Customers: 45,
        class2Customers: 112,
        class3Customers: 91,
        cooperatingCustomers: 156,
        testingCustomers: 62,
        closedCustomers: 30,
        totalContracts: 184,
        contractArchived: 142,
        contractPending: 28,
        contractRejected: 14,
      },
      '2025': {
        signingTarget: 42000000,
        signingActual: 40500000,
        collectionTarget: 38000000,
        collectionActual: 36800000,
        totalCustomers: 210,
        class1Customers: 38,
        class2Customers: 95,
        class3Customers: 77,
        cooperatingCustomers: 140,
        testingCustomers: 48,
        closedCustomers: 22,
        totalContracts: 160,
        contractArchived: 135,
        contractPending: 15,
        contractRejected: 10,
      },
      '2024': {
        signingTarget: 36000000,
        signingActual: 35500000,
        collectionTarget: 33000000,
        collectionActual: 32400000,
        totalCustomers: 185,
        class1Customers: 30,
        class2Customers: 85,
        class3Customers: 70,
        cooperatingCustomers: 125,
        testingCustomers: 40,
        closedCustomers: 20,
        totalContracts: 140,
        contractArchived: 120,
        contractPending: 12,
        contractRejected: 8,
      }
    },
    sichuan: {
      '2026': {
        signingTarget: 35000000,
        signingActual: 23200000,
        collectionTarget: 31500000,
        collectionActual: 20100000,
        totalCustomers: 174,
        class1Customers: 32,
        class2Customers: 78,
        class3Customers: 64,
        cooperatingCustomers: 110,
        testingCustomers: 44,
        closedCustomers: 20,
        totalContracts: 129,
        contractArchived: 100,
        contractPending: 20,
        contractRejected: 9,
      },
      '2025': {
        signingTarget: 29400000,
        signingActual: 28350000,
        collectionTarget: 26600000,
        collectionActual: 25760000,
        totalCustomers: 147,
        class1Customers: 27,
        class2Customers: 66,
        class3Customers: 54,
        cooperatingCustomers: 98,
        testingCustomers: 34,
        closedCustomers: 15,
        totalContracts: 112,
        contractArchived: 94,
        contractPending: 11,
        contractRejected: 7,
      },
      '2024': {
        signingTarget: 25200000,
        signingActual: 24850000,
        collectionTarget: 23100000,
        collectionActual: 22680000,
        totalCustomers: 130,
        class1Customers: 21,
        class2Customers: 60,
        class3Customers: 49,
        cooperatingCustomers: 88,
        testingCustomers: 28,
        closedCustomers: 14,
        totalContracts: 98,
        contractArchived: 84,
        contractPending: 8,
        contractRejected: 6,
      }
    },
    xizang: {
      '2026': {
        signingTarget: 15000000,
        signingActual: 9600000,
        collectionTarget: 13500000,
        collectionActual: 8100000,
        totalCustomers: 74,
        class1Customers: 13,
        class2Customers: 34,
        class3Customers: 27,
        cooperatingCustomers: 46,
        testingCustomers: 18,
        closedCustomers: 10,
        totalContracts: 55,
        contractArchived: 42,
        contractPending: 8,
        contractRejected: 5,
      },
      '2025': {
        signingTarget: 12600000,
        signingActual: 12150000,
        collectionTarget: 11400000,
        collectionActual: 11040000,
        totalCustomers: 63,
        class1Customers: 11,
        class2Customers: 29,
        class3Customers: 23,
        cooperatingCustomers: 42,
        testingCustomers: 14,
        closedCustomers: 7,
        totalContracts: 48,
        contractArchived: 41,
        contractPending: 4,
        contractRejected: 3,
      },
      '2024': {
        signingTarget: 10800000,
        signingActual: 10650000,
        collectionTarget: 9900000,
        collectionActual: 9720000,
        totalCustomers: 55,
        class1Customers: 9,
        class2Customers: 25,
        class3Customers: 21,
        cooperatingCustomers: 37,
        testingCustomers: 12,
        closedCustomers: 6,
        totalContracts: 42,
        contractArchived: 36,
        contractPending: 4,
        contractRejected: 2,
      }
    }
  };

  const activeStats = regionStats[selectedRegion][selectedYear];

  // Calculated rates
  const signingProgress = ((activeStats.signingActual / activeStats.signingTarget) * 100) * animProgress;
  const collectionProgress = ((activeStats.collectionActual / activeStats.collectionTarget) * 100) * animProgress;

  // Helper to compute quarterly targets breakdown
  const getQuarterlyBreakdown = (progress: number) => {
    const q1Max = 10;
    const q2Max = 15;
    const q3Max = 30;
    const q4Max = 45;

    let remaining = progress;
    
    const q1 = Math.min(q1Max, remaining);
    remaining = Math.max(0, remaining - q1Max);

    const q2 = Math.min(q2Max, remaining);
    remaining = Math.max(0, remaining - q2Max);

    const q3 = Math.min(q3Max, remaining);
    remaining = Math.max(0, remaining - q3Max);

    const q4 = Math.min(q4Max, remaining);

    return {
      q1: Number(q1.toFixed(1)),
      q2: Number(q2.toFixed(1)),
      q3: Number(q3.toFixed(1)),
      q4: Number(q4.toFixed(1)),
      completedQ1: q1 >= q1Max,
      completedQ2: q2 >= q2Max,
      completedQ3: q3 >= q3Max,
      completedQ4: q4 >= q4Max,
    };
  };

  const signingBreakdown = getQuarterlyBreakdown(signingProgress);
  const collectionBreakdown = getQuarterlyBreakdown(collectionProgress);

  const isSigningActiveQ1 = signingProgress <= 10;
  const isSigningActiveQ2 = signingProgress > 10 && signingProgress <= 25;
  const isSigningActiveQ3 = signingProgress > 25 && signingProgress <= 55;
  const isSigningActiveQ4 = signingProgress > 55;

  const isCollectionActiveQ1 = collectionProgress <= 10;
  const isCollectionActiveQ2 = collectionProgress > 10 && collectionProgress <= 25;
  const isCollectionActiveQ3 = collectionProgress > 25 && collectionProgress <= 55;
  const isCollectionActiveQ4 = collectionProgress > 55;

  const regionMultiplier = selectedRegion === 'chuanzang' ? 1.0 : (selectedRegion === 'sichuan' ? 0.7 : 0.3);

  // Monthly Breakdown with 2023, 2024, 2025, 2026 and This Month's Plan (In Ten Thousand ¥ units)
  const monthlyBarData = [
    { month: '1月', y2023: 150, y2024: 180, y2025: 220, y2026: 250, plan: 240 },
    { month: '2月', y2023: 130, y2024: 160, y2025: 190, y2026: 210, plan: 200 },
    { month: '3月', y2023: 220, y2024: 250, y2025: 310, y2026: 350, plan: 330 },
    { month: '4月', y2023: 280, y2024: 320, y2025: 380, y2026: 440, plan: 420 },
    { month: '5月', y2023: 260, y2024: 290, y2025: 350, y2026: 410, plan: 390 },
    { month: '6月', y2023: 320, y2024: 380, y2025: 450, y2026: 520, plan: 500 },
    { month: '7月', y2023: 210, y2024: 240, y2025: 290, y2026: 0, plan: 320 },
    { month: '8月', y2023: 190, y2024: 220, y2025: 270, y2026: 0, plan: 300 },
    { month: '9月', y2023: 270, y2024: 310, y2025: 370, y2026: 0, plan: 410 },
    { month: '10月', y2023: 220, y2024: 260, y2025: 310, y2026: 0, plan: 340 },
    { month: '11月', y2023: 240, y2024: 280, y2025: 340, y2026: 0, plan: 370 },
    { month: '12月', y2023: 310, y2024: 360, y2025: 430, y2026: 0, plan: 480 },
  ];

  const scaledMonthlyBarData = monthlyBarData.map(item => ({
    month: item.month,
    y2023: Math.round(item.y2023 * regionMultiplier),
    y2024: Math.round(item.y2024 * regionMultiplier),
    y2025: Math.round(item.y2025 * regionMultiplier),
    y2026: Math.round(item.y2026 * regionMultiplier),
    plan: Math.round(item.plan * regionMultiplier),
  }));

  // Monthly Signed Contract amount data (In Ten Thousand ¥ units)
  const monthlySignedData = [
    { month: '1月', y2023: 180, y2024: 210, y2025: 250, y2026: 280, plan: 270 },
    { month: '2月', y2023: 140, y2024: 170, y2025: 200, y2026: 220, plan: 210 },
    { month: '3月', y2023: 240, y2024: 280, y2025: 330, y2026: 370, plan: 350 },
    { month: '4月', y2023: 300, y2024: 350, y2025: 410, y2026: 460, plan: 440 },
    { month: '5月', y2023: 280, y2024: 310, y2025: 380, y2026: 430, plan: 410 },
    { month: '6月', y2023: 350, y2024: 410, y2025: 480, y2026: 550, plan: 520 },
    { month: '7月', y2023: 230, y2024: 260, y2025: 310, y2026: 0, plan: 340 },
    { month: '8月', y2023: 200, y2024: 240, y2025: 290, y2026: 0, plan: 320 },
    { month: '9月', y2023: 290, y2024: 330, y2025: 390, y2026: 0, plan: 430 },
    { month: '10月', y2023: 240, y2024: 280, y2025: 330, y2026: 0, plan: 360 },
    { month: '11月', y2023: 260, y2024: 300, y2025: 360, y2026: 0, plan: 390 },
    { month: '12月', y2023: 330, y2024: 390, y2025: 460, y2026: 0, plan: 500 },
  ];

  const scaledMonthlySignedData = monthlySignedData.map(item => ({
    month: item.month,
    y2023: Math.round(item.y2023 * regionMultiplier),
    y2024: Math.round(item.y2024 * regionMultiplier),
    y2025: Math.round(item.y2025 * regionMultiplier),
    y2026: Math.round(item.y2026 * regionMultiplier),
    plan: Math.round(item.plan * regionMultiplier),
  }));

  // Find max value for scaling bar charts
  const maxBarValue = Math.max(
    ...scaledMonthlyBarData.flatMap(d => [d.y2023, d.y2024, d.y2025, d.y2026, d.plan])
  ) || 1;
  const maxSignedValue = Math.max(
    ...scaledMonthlySignedData.flatMap(d => [d.y2023, d.y2024, d.y2025, d.y2026, d.plan])
  ) || 1;

  // Dynamic customer stats calculations based on selectedRegion/Year/activeCustomerSegment
  const getCustomerData = () => {
    const mult = regionMultiplier;
    let total = 0;
    let class1 = 0;
    let class2 = 0;
    let class3 = 0;

    if (activeCustomerSegment === 'all') {
      total = activeStats.totalCustomers;
      class1 = activeStats.class1Customers;
      class2 = activeStats.class2Customers;
      class3 = activeStats.class3Customers;
    } else if (activeCustomerSegment === 'cooperating') {
      total = Math.round(104 * mult);
      class1 = Math.round(35 * mult);
      class2 = Math.round(55 * mult);
      class3 = total - class1 - class2;
    } else if (activeCustomerSegment === 'expiry60') {
      total = Math.round(44 * mult);
      class1 = Math.round(15 * mult);
      class2 = Math.round(20 * mult);
      class3 = total - class1 - class2;
    } else if (activeCustomerSegment === 'expired') {
      total = Math.round(30 * mult);
      class1 = Math.round(8 * mult);
      class2 = Math.round(15 * mult);
      class3 = total - class1 - class2;
    } else if (activeCustomerSegment === 'testing') {
      total = activeStats.testingCustomers;
      class1 = Math.round(15 * mult);
      class2 = Math.round(32 * mult);
      class3 = total - class1 - class2;
    } else if (activeCustomerSegment === 'closed') {
      total = activeStats.closedCustomers;
      class1 = Math.round(5 * mult);
      class2 = Math.round(15 * mult);
      class3 = total - class1 - class2;
    }
    return { total, class1, class2, class3 };
  };

  const currentCustomerData = getCustomerData();

  // Monthly newly added institutions and signed contracts data for the custom line chart
  const yearMultiplier = selectedYear === '2026' ? 1.0 : (selectedYear === '2025' ? 0.85 : 0.7);
  const totalMultiplier = regionMultiplier * yearMultiplier;

  const monthlyLineData = [
    { month: '1月', newInst: Math.round(12 * totalMultiplier), newSign: Math.round(15 * totalMultiplier) },
    { month: '2月', newInst: Math.round(8 * totalMultiplier), newSign: Math.round(10 * totalMultiplier) },
    { month: '3月', newInst: Math.round(18 * totalMultiplier), newSign: Math.round(22 * totalMultiplier) },
    { month: '4月', newInst: Math.round(22 * totalMultiplier), newSign: Math.round(28 * totalMultiplier) },
    { month: '5月', newInst: Math.round(15 * totalMultiplier), newSign: Math.round(18 * totalMultiplier) },
    { month: '6月', newInst: Math.round(25 * totalMultiplier), newSign: Math.round(32 * totalMultiplier) },
    { month: '7月', newInst: Math.round(14 * totalMultiplier), newSign: Math.round(18 * totalMultiplier) },
    { month: '8月', newInst: Math.round(12 * totalMultiplier), newSign: Math.round(15 * totalMultiplier) },
    { month: '9月', newInst: Math.round(20 * totalMultiplier), newSign: Math.round(24 * totalMultiplier) },
    { month: '10月', newInst: Math.round(16 * totalMultiplier), newSign: Math.round(20 * totalMultiplier) },
    { month: '11月', newInst: Math.round(18 * totalMultiplier), newSign: Math.round(22 * totalMultiplier) },
    { month: '12月', newInst: Math.round(24 * totalMultiplier), newSign: Math.round(30 * totalMultiplier) },
  ];

  // Format currency helper
  const formatYuan = (cents: number) => {
    return `¥${(cents / 10000).toLocaleString('zh-CN', { maximumFractionDigits: 1 })}万`;
  };

  const formatCustomYuan = (num: number) => {
    return `¥${num.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}元`;
  };

  return (
    <div className="p-6 flex flex-col gap-6 bg-[#F8FAFC] grow overflow-y-auto selection:bg-blue-100 selection:text-blue-800" id="business_dashboard_view">
      
      {/* Dashboard Top Header Control Panel */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-5 rounded-xl border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-blue-50 text-blue-600 rounded-lg">
              <Activity className="w-5 h-5" />
            </span>
            <h1 className="text-lg font-bold text-slate-800 tracking-tight">销售与客户业务看板</h1>
          </div>
          <p className="text-[14px] text-slate-400 mt-1">
            全景展示指定统计单元本年度的总体目标与各项达成情况
          </p>
        </div>

        {/* Action Widgets */}
        <div className="flex flex-wrap items-center gap-3 shrink-0 self-end md:self-auto">
          {/* Current Selection Tag Info */}
          <div className="flex items-center gap-3.5 bg-blue-50/50 border border-blue-100/80 rounded-lg px-3.5 py-1.5 mr-1 shadow-xs text-[16px]">
            <div className="text-xs text-slate-600 font-medium">
              统计单元：<span className="font-bold text-slate-800 text-[14px]">{regionInfo[selectedRegion].label}</span>
            </div>
            <div className="w-px h-3 bg-slate-200"></div>
            <div className="text-xs text-slate-600 font-medium">
              区域销售：<span className="font-bold text-blue-600">{regionInfo[selectedRegion].sales}</span>
            </div>
          </div>

          {/* Region selector select box: 统计单元 */}
          <div className="flex items-center gap-2">
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value as any)}
              className="text-xs font-bold text-slate-700 bg-white border border-slate-200 hover:border-slate-300 rounded-lg px-3 py-1.5 shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none cursor-pointer transition-all min-w-[130px]"
            >
              <option value="chuanzang">川藏区域</option>
              <option value="sichuan">  ├── 四川区域</option>
              <option value="xizang">  └── 西藏区域</option>
            </select>
          </div>
        </div>
      </div>

      {/* Row 1: Signing Target & Money Collection Progress Gauge Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" id="dashboard_row_targets">
        
        {/* Card 1: 认定回款计划 */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-[0_1px_4px_rgba(0,0,0,0.02)] flex flex-col md:flex-row items-center gap-6 relative overflow-hidden group hover:shadow-md transition-shadow">
          <div className="absolute right-0 top-0 w-24 h-24 bg-emerald-50/30 rounded-full blur-2xl -mr-6 -mt-6"></div>
          
          {/* SVG Gauge circle left side */}
          <div className="relative shrink-0 flex flex-col items-center gap-2 select-none">
            <div className="relative flex items-center justify-center">
              <svg className="w-32 h-32 transform -rotate-90">
                {/* Q1 Target Segment (10%) */}
                <circle
                  cx="64"
                  cy="64"
                  r="50"
                  stroke="#D1FAE5"
                  strokeWidth="10"
                  fill="transparent"
                  strokeDasharray={`${0.10 * 2 * Math.PI * 50 - 2.5} ${2 * Math.PI * 50}`}
                  strokeDashoffset={0}
                />
                {/* Q2 Target Segment (15%) */}
                <circle
                  cx="64"
                  cy="64"
                  r="50"
                  stroke="#A7F3D0"
                  strokeWidth="10"
                  fill="transparent"
                  strokeDasharray={`${0.15 * 2 * Math.PI * 50 - 2.5} ${2 * Math.PI * 50}`}
                  strokeDashoffset={-0.10 * 2 * Math.PI * 50}
                />
                {/* Q3 Target Segment (30%) */}
                <circle
                  cx="64"
                  cy="64"
                  r="50"
                  stroke="#6EE7B7"
                  strokeWidth="10"
                  fill="transparent"
                  strokeDasharray={`${0.30 * 2 * Math.PI * 50 - 2.5} ${2 * Math.PI * 50}`}
                  strokeDashoffset={-0.25 * 2 * Math.PI * 50}
                />
                {/* Q4 Target Segment (45%) */}
                <circle
                  cx="64"
                  cy="64"
                  r="50"
                  stroke="#34D399"
                  strokeWidth="10"
                  fill="transparent"
                  strokeDasharray={`${0.45 * 2 * Math.PI * 50 - 2.5} ${2 * Math.PI * 50}`}
                  strokeDashoffset={-0.55 * 2 * Math.PI * 50}
                />
                {/* Actual overlay path */}
                <circle
                  cx="64"
                  cy="64"
                  r="50"
                  stroke="#10B981"
                  strokeWidth="10"
                  fill="transparent"
                  strokeDasharray={2 * Math.PI * 50}
                  strokeDashoffset={((100 - collectionProgress) / 100) * (2 * Math.PI * 50)}
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-out opacity-90"
                />
              </svg>
              <div className="absolute flex flex-col items-center justify-center text-center">
                <span className="text-2xl font-black text-slate-800">{collectionProgress.toFixed(1)}%</span>
                <span className="text-[10px] text-slate-400 font-semibold tracking-wider">已完成回收</span>
              </div>
            </div>
          </div>
 
          {/* Details right side */}
          <div className="flex-1 w-full flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[14px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded shadow-sm tracking-wider uppercase">年度回款目标</span>
              <span className="text-slate-300 group-hover:text-emerald-500 transition-colors">
                <Percent className="w-5 h-5" />
              </span>
            </div>
            
            <div className="mt-3 flex flex-col gap-1">
              <div className="flex items-baseline gap-2">
                <span className="text-[18px] font-bold text-slate-800 font-mono tracking-tight">
                  {formatCustomYuan(activeStats.collectionActual)}
                </span>
                <span className="text-xs text-slate-400 font-medium">/ 目标 {formatCustomYuan(activeStats.collectionTarget)}</span>
              </div>
              <p className="text-xs text-slate-400">截止目前已认定的年度总回款金额</p>

              {/* Live quarterly breakdown display */}
              <div className="mt-2.5 grid grid-cols-4 gap-1 border-t border-slate-100 pt-2.5 text-left">
                <div>
                  <div className={`text-slate-400 leading-none ${isCollectionActiveQ1 ? 'text-[14px] font-bold' : 'text-[12px] font-normal'}`}>Q1(10%)</div>
                  <div className={`mt-1.5 ${isCollectionActiveQ1 ? 'text-[14px] font-bold' : 'text-[12px] font-normal'} ${collectionBreakdown.completedQ1 ? 'text-emerald-600' : 'text-blue-600'}`}>
                    {collectionBreakdown.q1.toFixed(1)}%
                  </div>
                </div>
                <div>
                  <div className={`text-slate-400 leading-none ${isCollectionActiveQ2 ? 'text-[14px] font-bold' : 'text-[12px] font-normal'}`}>Q2(15%)</div>
                  <div className={`mt-1.5 ${isCollectionActiveQ2 ? 'text-[14px] font-bold' : 'text-[12px] font-normal'} ${collectionBreakdown.completedQ2 ? 'text-emerald-600' : (collectionBreakdown.q2 > 0 ? 'text-blue-600' : 'text-slate-400')}`}>
                    {collectionBreakdown.q2.toFixed(1)}%
                  </div>
                </div>
                <div>
                  <div className={`text-slate-400 leading-none ${isCollectionActiveQ3 ? 'text-[14px] font-bold' : 'text-[12px] font-normal'}`}>Q3(30%)</div>
                  <div className={`mt-1.5 ${isCollectionActiveQ3 ? 'text-[14px] font-bold' : 'text-[12px] font-normal'} ${collectionBreakdown.completedQ3 ? 'text-emerald-600' : (collectionBreakdown.q3 > 0 ? 'text-blue-600' : 'text-slate-400')}`}>
                    {collectionBreakdown.q3.toFixed(1)}%
                  </div>
                </div>
                <div>
                  <div className={`text-slate-400 leading-none ${isCollectionActiveQ4 ? 'text-[14px] font-bold' : 'text-[12px] font-normal'}`}>Q4(45%)</div>
                  <div className={`mt-1.5 ${isCollectionActiveQ4 ? 'text-[14px] font-bold' : 'text-[12px] font-normal'} ${collectionBreakdown.completedQ4 ? 'text-emerald-600' : (collectionBreakdown.q4 > 0 ? 'text-blue-600' : 'text-slate-400')}`}>
                    {collectionBreakdown.q4.toFixed(1)}%
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Card 2: 本年度签单看板 */}
        <div 
          onClick={() => {}}
          className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-[0_1px_4px_rgba(0,0,0,0.02)] flex flex-col md:flex-row items-center gap-6 relative overflow-hidden group hover:shadow-md cursor-pointer hover:bg-blue-50/60 hover:border-blue-200 transition-all duration-300"
        >
          <div className="absolute right-0 top-0 w-24 h-24 bg-blue-50/30 rounded-full blur-2xl -mr-6 -mt-6"></div>
          
          {/* SVG Gauge circle left side */}
          <div className="relative shrink-0 flex flex-col items-center gap-2 select-none">
            <div className="relative flex items-center justify-center">
              <svg className="w-32 h-32 transform -rotate-90">
                {/* Q1 Target Segment (10%) */}
                <circle
                  cx="64"
                  cy="64"
                  r="50"
                  stroke="#DBEAFE"
                  strokeWidth="10"
                  fill="transparent"
                  strokeDasharray={`${0.10 * 2 * Math.PI * 50 - 2.5} ${2 * Math.PI * 50}`}
                  strokeDashoffset={0}
                />
                {/* Q2 Target Segment (15%) */}
                <circle
                  cx="64"
                  cy="64"
                  r="50"
                  stroke="#BFDBFE"
                  strokeWidth="10"
                  fill="transparent"
                  strokeDasharray={`${0.15 * 2 * Math.PI * 50 - 2.5} ${2 * Math.PI * 50}`}
                  strokeDashoffset={-0.10 * 2 * Math.PI * 50}
                />
                {/* Q3 Target Segment (30%) */}
                <circle
                  cx="64"
                  cy="64"
                  r="50"
                  stroke="#93C5FD"
                  strokeWidth="10"
                  fill="transparent"
                  strokeDasharray={`${0.30 * 2 * Math.PI * 50 - 2.5} ${2 * Math.PI * 50}`}
                  strokeDashoffset={-0.25 * 2 * Math.PI * 50}
                />
                {/* Q4 Target Segment (45%) */}
                <circle
                  cx="64"
                  cy="64"
                  r="50"
                  stroke="#60A5FA"
                  strokeWidth="10"
                  fill="transparent"
                  strokeDasharray={`${0.45 * 2 * Math.PI * 50 - 2.5} ${2 * Math.PI * 50}`}
                  strokeDashoffset={-0.55 * 2 * Math.PI * 50}
                />
                {/* Actual overlay path */}
                <circle
                  cx="64"
                  cy="64"
                  r="50"
                  stroke="#2563EB"
                  strokeWidth="10"
                  fill="transparent"
                  strokeDasharray={2 * Math.PI * 50}
                  strokeDashoffset={((100 - signingProgress) / 100) * (2 * Math.PI * 50)}
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-out opacity-90"
                />
              </svg>
              <div className="absolute flex flex-col items-center justify-center text-center">
                <span className="text-2xl font-black text-slate-800">{signingProgress.toFixed(1)}%</span>
                <span className="text-[10px] text-slate-400 font-semibold tracking-wider">已达成进度</span>
              </div>
            </div>
          </div>
 
          {/* Details right side */}
          <div className="flex-1 w-full flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[14px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded shadow-sm tracking-wider uppercase">年度签单目标</span>
              <span className="text-slate-300 group-hover:text-blue-500 transition-colors">
                <Target className="w-5 h-5" />
              </span>
            </div>
            
            <div className="mt-3 flex flex-col gap-1">
              <div className="flex items-baseline gap-2">
                <span className="text-[18px] font-bold text-slate-800 font-mono tracking-tight">
                  {formatCustomYuan(activeStats.signingActual)}
                </span>
                <span className="text-xs text-slate-400 font-medium">/ 目标 {formatCustomYuan(activeStats.signingTarget)}</span>
              </div>
              <p className="text-xs text-slate-400">截止目前本年度已签订的项目金额</p>
 
              {/* Live quarterly breakdown display */}
              <div className="mt-2.5 grid grid-cols-4 gap-1 border-t border-slate-100 pt-2.5 text-left">
                <div>
                  <div className={`text-slate-400 leading-none ${isSigningActiveQ1 ? 'text-[14px] font-bold' : 'text-[12px] font-normal'}`}>Q1(10%)</div>
                  <div className={`mt-1.5 ${isSigningActiveQ1 ? 'text-[14px] font-bold' : 'text-[12px] font-normal'} ${signingBreakdown.completedQ1 ? 'text-emerald-600' : 'text-blue-600'}`}>
                    {signingBreakdown.q1.toFixed(1)}%
                  </div>
                </div>
                <div>
                  <div className={`text-slate-400 leading-none ${isSigningActiveQ2 ? 'text-[14px] font-bold' : 'text-[12px] font-normal'}`}>Q2(15%)</div>
                  <div className={`mt-1.5 ${isSigningActiveQ2 ? 'text-[14px] font-bold' : 'text-[12px] font-normal'} ${signingBreakdown.completedQ2 ? 'text-emerald-600' : (signingBreakdown.q2 > 0 ? 'text-blue-600' : 'text-slate-400')}`}>
                    {signingBreakdown.q2.toFixed(1)}%
                  </div>
                </div>
                <div>
                  <div className={`text-slate-400 leading-none ${isSigningActiveQ3 ? 'text-[14px] font-bold' : 'text-[12px] font-normal'}`}>Q3(30%)</div>
                  <div className={`mt-1.5 ${isSigningActiveQ3 ? 'text-[14px] font-bold' : 'text-[12px] font-normal'} ${signingBreakdown.completedQ3 ? 'text-emerald-600' : (signingBreakdown.q3 > 0 ? 'text-blue-600' : 'text-slate-400')}`}>
                    {signingBreakdown.q3.toFixed(1)}%
                  </div>
                </div>
                <div>
                  <div className={`text-slate-400 leading-none ${isSigningActiveQ4 ? 'text-[14px] font-bold' : 'text-[12px] font-normal'}`}>Q4(45%)</div>
                  <div className={`mt-1.5 ${isSigningActiveQ4 ? 'text-[14px] font-bold' : 'text-[12px] font-normal'} ${signingBreakdown.completedQ4 ? 'text-emerald-600' : (signingBreakdown.q4 > 0 ? 'text-blue-600' : 'text-slate-400')}`}>
                    {signingBreakdown.q4.toFixed(1)}%
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Row 2: Customer Classification & Status Breakdown Bento Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" id="dashboard_row_bento">
        
        {/* Column 1: Customer distribution */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.02)] flex flex-col justify-between col-span-1 lg:col-span-1">
          <div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-blue-600" />
                <h3 className="text-sm font-bold text-slate-800">客户统计</h3>
              </div>
              
              {/* Toggle filters - expanded categories */}
              <div className="flex flex-wrap bg-slate-100 rounded-md p-0.5 text-[10px] font-semibold text-slate-600 gap-px">
                <button
                  onClick={() => setActiveCustomerSegment('all')}
                  className={`px-2 py-0.5 rounded transition-all duration-150 text-[12px] ${activeCustomerSegment === 'all' ? 'bg-white text-blue-700 shadow-xs' : 'hover:bg-slate-200/50'}`}
                >
                  全部
                </button>
                <button
                  onClick={() => setActiveCustomerSegment('cooperating')}
                  className={`px-2 py-0.5 rounded transition-all duration-150 text-[12px] font-normal ${activeCustomerSegment === 'cooperating' ? 'bg-white text-blue-700 shadow-xs' : 'hover:bg-slate-200/50'}`}
                >
                  当前正式合作
                </button>
                <button
                  onClick={() => setActiveCustomerSegment('expiry60')}
                  className={`px-2 py-0.5 rounded transition-all duration-150 text-[12px] font-normal ${activeCustomerSegment === 'expiry60' ? 'bg-white text-blue-700 shadow-xs' : 'hover:bg-slate-200/50'}`}
                >
                  60天内到期客户
                </button>
                <button
                  onClick={() => setActiveCustomerSegment('expired')}
                  className={`px-2 py-0.5 rounded transition-all duration-150 text-[12px] font-normal ${activeCustomerSegment === 'expired' ? 'bg-white text-blue-700 shadow-xs' : 'hover:bg-slate-200/50'}`}
                >
                  本年度已过期
                </button>
                <button
                  onClick={() => setActiveCustomerSegment('testing')}
                  className={`px-2 py-0.5 rounded transition-all duration-150 text-[12px] font-normal ${activeCustomerSegment === 'testing' ? 'bg-white text-blue-700 shadow-xs' : 'hover:bg-slate-200/50'}`}
                >
                  试用中
                </button>
                <button
                  onClick={() => setActiveCustomerSegment('closed')}
                  className={`px-2 py-0.5 rounded transition-all duration-150 text-[12px] font-normal ${activeCustomerSegment === 'closed' ? 'bg-white text-blue-700 shadow-xs' : 'hover:bg-slate-200/50'}`}
                >
                  关停/未开通
                </button>
              </div>
            </div>

            {/* Upper Section: Core counts display in a highly polished bento pattern */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 my-5">
              {/* Left card: Total Institutions display */}
              <div className="sm:col-span-1 bg-gradient-to-br from-blue-50/80 to-indigo-50/20 p-4 rounded-xl border border-blue-100/60 flex flex-col justify-center shadow-xs">
                <span className="text-[12px] text-slate-400 font-bold block uppercase tracking-wider">机构数</span>
                <div className="flex items-baseline gap-0.5 mt-1">
                  <span className="text-3xl font-black text-blue-600 font-mono tracking-tight leading-none">
                    {currentCustomerData.total}
                  </span>
                  <span className="text-xs text-slate-500 font-medium">个</span>
                </div>
              </div>

              {/* Right: Classifications breakdown */}
              <div className="sm:col-span-3 grid grid-cols-3 gap-3">
                {/* 一类机构 */}
                <div className="bg-slate-50/50 hover:bg-slate-50 border border-slate-100/80 p-3 rounded-xl flex flex-col justify-center transition-all duration-150 shadow-2xs">
                  <div className="flex items-center gap-1 text-[10px] text-slate-400 font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                    <span className="text-[12px]">一类机构</span>
                  </div>
                  <div className="flex items-baseline gap-0.5 mt-1">
                    <span className="text-xl font-black text-slate-700 font-mono leading-none">
                      {currentCustomerData.class1}
                    </span>
                    <span className="text-[10px] text-slate-400">个</span>
                  </div>
                </div>

                {/* 二类机构 */}
                <div className="bg-slate-50/50 hover:bg-slate-50 border border-slate-100/80 p-3 rounded-xl flex flex-col justify-center transition-all duration-150 shadow-2xs">
                  <div className="flex items-center gap-1 text-[10px] text-slate-400 font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500"></span>
                    <span className="text-[12px]">二类机构</span>
                  </div>
                  <div className="flex items-baseline gap-0.5 mt-1">
                    <span className="text-xl font-black text-slate-700 font-mono leading-none">
                      {currentCustomerData.class2}
                    </span>
                    <span className="text-[10px] text-slate-400">个</span>
                  </div>
                </div>

                {/* 三类机构 */}
                <div className="bg-slate-50/50 hover:bg-slate-50 border border-slate-100/80 p-3 rounded-xl flex flex-col justify-center transition-all duration-150 shadow-2xs">
                  <div className="flex items-center gap-1 text-[10px] text-slate-400 font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                    <span className="text-[12px]">三类机构</span>
                  </div>
                  <div className="flex items-baseline gap-0.5 mt-1">
                    <span className="text-xl font-black text-slate-700 font-mono leading-none">
                      {currentCustomerData.class3}
                    </span>
                    <span className="text-[10px] text-slate-400">个</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Trend line chart area */}
            <div className="border border-slate-100 rounded-xl p-4 bg-slate-50/30 relative">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-1.5">
                  <div className="w-1 h-3.5 bg-blue-600 rounded-full"></div>
                  <span className="text-xs font-bold text-slate-700">新增机构趋势 (1月-12月)</span>
                </div>
                {/* Legend */}
                <div className="flex items-center gap-3 text-[10px] font-bold">
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                    <span className="text-slate-500">新增机构数</span>
                  </div>
                </div>
              </div>

              {/* Custom SVG Line Chart */}
              {(() => {
                const W = 540;
                const H = 150;
                const padLeft = 30;
                const padRight = 15;
                const padTop = 15;
                const padBottom = 20;
                const plotW = W - padLeft - padRight;
                const plotH = H - padTop - padBottom;
                
                // Only use the first 6 elements (1月-6月) for max calculation and plotting data
                const activeData = monthlyLineData.slice(0, 6);
                const maxVal = Math.max(...activeData.map(d => d.newInst)) || 1;
                const yMax = Math.max(10, Math.ceil(maxVal * 1.15));

                // pointsInst needs to calculate for all months so the X coordinates map correctly for all 12 grid ticks
                const pointsInst = monthlyLineData.map((d, i) => {
                  const x = padLeft + (i / 11) * plotW;
                  const y = H - padBottom - (d.newInst / yMax) * plotH;
                  return { x, y, val: d.newInst };
                });

                const activePointsInst = pointsInst.slice(0, 6);
                const pathDInst = activePointsInst.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
                const areaDInst = activePointsInst.length > 0 
                  ? `${pathDInst} L ${activePointsInst[activePointsInst.length - 1].x} ${H - padBottom} L ${activePointsInst[0].x} ${H - padBottom} Z`
                  : '';

                // Horizontal grid lines
                const gridTicks = [0, yMax * 0.33, yMax * 0.66, yMax];

                return (
                  <div className="w-full relative select-none">
                    <svg className="w-full h-auto" viewBox={`0 0 ${W} ${H}`} fill="none" xmlns="http://www.w3.org/2000/svg">
                      <defs>
                        <linearGradient id="blueGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.15" />
                          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.0" />
                        </linearGradient>
                      </defs>

                      {/* Grid Lines & Y-Axis Labels */}
                      {gridTicks.map((tickVal, idx) => {
                        const y = H - padBottom - (tickVal / yMax) * plotH;
                        return (
                          <g key={idx}>
                            <line
                              x1={padLeft}
                              y1={y}
                              x2={W - padRight}
                              y2={y}
                              stroke="#F1F5F9"
                              strokeWidth="1"
                              strokeDasharray="3 3"
                            />
                            <text
                              x={padLeft - 6}
                              y={y + 3}
                              className="text-[9px] font-bold font-mono fill-slate-400 text-right"
                              textAnchor="end"
                            >
                              {Math.round(tickVal)}
                            </text>
                          </g>
                        );
                      })}

                      {/* Area fills */}
                      {areaDInst && <path d={areaDInst} fill="url(#blueGradient)" />}

                      {/* Line paths */}
                      {pathDInst && <path d={pathDInst} stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />}

                      {/* Circle points */}
                      {monthlyLineData.map((d, i) => {
                        if (i >= 6) return null; // Only display up to 6月
                        const isHovered = hoveredLineIndex === i;
                        return (
                          <g key={i}>
                            {/* Inst circle */}
                            <circle
                              cx={pointsInst[i].x}
                              cy={pointsInst[i].y}
                              r={isHovered ? 4 : 2}
                              className="transition-all duration-150"
                              fill="#FFFFFF"
                              stroke="#3B82F6"
                              strokeWidth={isHovered ? 2.5 : 1.5}
                            />
                          </g>
                        );
                      })}

                      {/* X-Axis labels */}
                      {monthlyLineData.map((d, i) => {
                        const x = padLeft + (i / 11) * plotW;
                        return (
                          <text
                            key={i}
                            x={x}
                            y={H - 5}
                            className={`text-[9px] font-bold font-sans transition-colors duration-150 fill-slate-400`}
                            textAnchor="middle"
                          >
                            {d.month}
                          </text>
                        );
                      })}

                      {/* Vertical helper line on hover */}
                      {hoveredLineIndex !== null && hoveredLineIndex < 6 && (
                        <line
                          x1={padLeft + (hoveredLineIndex / 11) * plotW}
                          y1={padTop}
                          x2={padLeft + (hoveredLineIndex / 11) * plotW}
                          y2={H - padBottom}
                          stroke="#94A3B8"
                          strokeWidth="1"
                          strokeDasharray="2 2"
                        />
                      )}

                      {/* Hover trigger zones */}
                      {monthlyLineData.map((d, i) => {
                        if (i >= 6) return null; // Only trigger tooltips up to 6月
                        const rectW = plotW / 11;
                        return (
                          <rect
                            key={i}
                            x={padLeft + (i * rectW) - (rectW / 2)}
                            y={padTop}
                            width={rectW}
                            height={plotH}
                            fill="transparent"
                            className="cursor-pointer"
                            onMouseEnter={() => setHoveredLineIndex(i)}
                            onMouseLeave={() => setHoveredLineIndex(null)}
                          />
                        );
                      })}
                    </svg>

                    {/* Interactive Floating Tooltip */}
                    {hoveredLineIndex !== null && hoveredLineIndex < 6 && (
                      <div
                        className="absolute bg-white/95 backdrop-blur-xs border border-slate-200/80 p-2.5 rounded-lg shadow-md pointer-events-none transition-all duration-150 flex flex-col gap-1 text-[10px]"
                        style={{
                          left: `${pointsInst[hoveredLineIndex].x > (W / 2) ? pointsInst[hoveredLineIndex].x / W * 100 - 32 : pointsInst[hoveredLineIndex].x / W * 100 + 4}%`,
                          top: '10px',
                          zIndex: 20
                        }}
                      >
                        <div className="font-bold text-slate-800 border-b border-slate-100 pb-1 mb-1">
                          {monthlyLineData[hoveredLineIndex].month} 统计数据
                        </div>
                        <div className="flex items-center gap-1.5 font-semibold text-blue-600">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                          <span>新增机构：{monthlyLineData[hoveredLineIndex].newInst} 个</span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>
          </div>
        </div>

        {/* Column 2: Contract Statistics */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.02)] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-pink-600" />
                <h3 className="text-sm font-bold text-slate-800">项目应收款与待开发票统计</h3>
              </div>
            </div>

            {(() => {
              const isChuanzang = selectedRegion === 'chuanzang' && selectedYear === '2026';
              
              let count1 = activeStats.totalContracts;
              let amount1 = 1238394;
              
              let count2 = Math.round(activeStats.contractPending * 1.9285);
              let amount2 = 653000;
              
              let ratio = 1;
              if (!isChuanzang) {
                ratio = activeStats.totalContracts / 184;
                amount1 = Math.round(1238394 * ratio);
                amount2 = Math.round(653000 * (activeStats.contractPending / 28));
                count2 = Math.round(activeStats.contractPending * 1.9285);
              }

              // Detailed aging statistics matching the screenshot precisely for Chuanzang, scaled proportionally for other regions
              const age1Count = isChuanzang ? 3 : Math.round(3 * ratio);
              const age1Amount = isChuanzang ? 456 : Math.round(456 * ratio);
              const age1_3Count = isChuanzang ? 4 : Math.round(4 * ratio);
              const age1_3Amount = isChuanzang ? 8500 : Math.round(8500 * ratio);
              const age2Count = isChuanzang ? 2 : Math.round(2 * ratio);
              const age2Amount = isChuanzang ? 7560 : Math.round(7560 * ratio);
              const age3Count = isChuanzang ? 1 : Math.round(1 * ratio);
              const age3Amount = isChuanzang ? 50000 : Math.round(50000 * ratio);
              const age4Count = 0;
              const age4Amount = 0;

              // Detailed aging statistics for Pending Invoices (total: 54 items, 653000元 for Chuanzang), scaled proportionally
              const invAge1Count = isChuanzang ? 30 : Math.round(30 * (activeStats.contractPending / 28));
              const invAge1Amount = isChuanzang ? 103000 : Math.round(103000 * (activeStats.contractPending / 28));
              const invAge1_3Count = isChuanzang ? 20 : Math.round(20 * (activeStats.contractPending / 28));
              const invAge1_3Amount = isChuanzang ? 120000 : Math.round(120000 * (activeStats.contractPending / 28));
              const invAge2Count = isChuanzang ? 15 : Math.round(15 * (activeStats.contractPending / 28));
              const invAge2Amount = isChuanzang ? 150000 : Math.round(150000 * (activeStats.contractPending / 28));
              const invAge3Count = isChuanzang ? 7 : Math.round(7 * (activeStats.contractPending / 28));
              const invAge3Amount = isChuanzang ? 200000 : Math.round(200000 * (activeStats.contractPending / 28));
              const invAge4Count = isChuanzang ? 2 : Math.round(2 * (activeStats.contractPending / 28));
              const invAge4Amount = isChuanzang ? 200000 : Math.round(200000 * (activeStats.contractPending / 28));

              return (
                <div className="my-5 space-y-4">
                  {/* Box 1: Receivable Items */}
                  <div className="border border-blue-100/80 bg-blue-50/10 rounded-xl p-4 flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <div className="flex flex-col justify-center">
                        <div className="flex items-center gap-1.5 text-slate-700 font-bold text-xs mb-1">
                          <FileCheck className="w-4 h-4 text-blue-600" />
                          <span>应收款项目</span>
                        </div>
                        <div className="flex items-baseline gap-1">
                          <span className="text-3xl font-black text-blue-600 font-mono leading-none">{count1}</span>
                          <span className="text-xs text-blue-400 font-bold ml-1">个</span>
                        </div>
                      </div>
                      <div className="text-right flex flex-col justify-center">
                        <span className="text-[12px] text-slate-400 block font-semibold leading-none mb-1">合计金额</span>
                        <span className="text-[14px] font-black block font-mono border px-1 rounded" style={{ fontSize: '16px', borderColor: '#ff0707', color: '#fb1010' }}>
                          {amount1.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}元
                        </span>
                      </div>
                    </div>

                    {/* Divider line */}
                    <div className="h-px bg-blue-100/60 w-full"></div>

                    {/* Aging statistics grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 pt-0.5">
                      <div className="flex flex-col gap-1 border-r border-blue-100/40 last:border-0 pr-2">
                        <span className="text-[12px] text-slate-400 font-semibold truncate" title="超期30天内应收款">超期30天内</span>
                        <div className="flex flex-col">
                          <span className="text-[12px] font-bold text-slate-700 font-mono">{age1Count}个</span>
                          <span className="text-[12px] font-bold text-blue-600 font-mono whitespace-nowrap">
                            {age1Amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}元
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1 border-r border-blue-100/40 last:border-0 px-2">
                        <span className="text-[12px] text-slate-400 font-semibold truncate" title="超期1-3个月应收款">超期1-3个月</span>
                        <div className="flex flex-col">
                          <span className="text-[12px] font-bold text-slate-700 font-mono">{age1_3Count}个</span>
                          <span className="text-[12px] font-bold text-blue-600 font-mono whitespace-nowrap">
                            {age1_3Amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}元
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1 border-r border-blue-100/40 last:border-0 px-2">
                        <span className="text-[12px] text-slate-400 font-semibold truncate" title="超期3个月-1年应收款">超期3个月-1年</span>
                        <div className="flex flex-col">
                          <span className="text-[12px] font-bold text-slate-700 font-mono">{age2Count}个</span>
                          <span className="text-[12px] font-bold text-blue-600 font-mono whitespace-nowrap">
                            {age2Amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}元
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1 border-r border-blue-100/40 last:border-0 px-2">
                        <span className="text-[12px] text-slate-400 font-semibold truncate" title="超期1年-2年应收款">超期1年-2年</span>
                        <div className="flex flex-col">
                          <span className="text-[12px] font-bold text-slate-700 font-mono">{age3Count}个</span>
                          <span className="text-[12px] font-bold text-blue-600 font-mono whitespace-nowrap">
                            {age3Amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}元
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1 last:border-0 pl-2">
                        <span className="text-[12px] text-slate-400 font-semibold truncate" title="超期2年以上应收款">超期2年以上</span>
                        <div className="flex flex-col">
                          <span className="text-[12px] font-bold text-slate-700 font-mono">{age4Count}个</span>
                          <span className="text-[12px] font-bold text-blue-600 font-mono whitespace-nowrap">
                            {age4Amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}元
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Box 2: Pending Invoices */}
                  <div className="border border-indigo-100/80 bg-indigo-50/10 rounded-xl p-4 flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <div className="flex flex-col justify-center">
                        <div className="flex items-center gap-1.5 text-slate-700 font-bold text-xs mb-1">
                          <Receipt className="w-4 h-4 text-indigo-600" />
                          <span>待开发票项目</span>
                        </div>
                        <div className="flex items-baseline gap-1">
                          <span className="text-3xl font-black text-indigo-600 font-mono leading-none">{count2}</span>
                          <span className="text-xs text-indigo-400 font-bold ml-1">个</span>
                        </div>
                      </div>
                      <div className="text-right flex flex-col justify-center">
                        <span className="text-[12px] text-slate-400 block font-semibold leading-none mb-1">合计金额</span>
                        <span className="text-[14px] font-black text-indigo-600 block font-mono" style={{ fontSize: '16px' }}>
                          {amount2.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}元
                        </span>
                      </div>
                    </div>

                    {/* Divider line */}
                    <div className="h-px bg-indigo-100/60 w-full"></div>

                    {/* Aging statistics grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 pt-0.5">
                      <div className="flex flex-col gap-1 border-r border-indigo-100/40 last:border-0 pr-2">
                        <span className="text-[12px] text-slate-400 font-semibold truncate" title="超期30天内待开发票">超期30天内</span>
                        <div className="flex flex-col">
                          <span className="text-[12px] font-bold text-slate-700 font-mono">{invAge1Count}个</span>
                          <span className="text-[12px] font-bold text-indigo-600 font-mono whitespace-nowrap">
                            {invAge1Amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}元
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1 border-r border-indigo-100/40 last:border-0 px-2">
                        <span className="text-[12px] text-slate-400 font-semibold truncate" title="超期1-3个月待开发票">超期1-3个月</span>
                        <div className="flex flex-col">
                          <span className="text-[12px] font-bold text-slate-700 font-mono">{invAge1_3Count}个</span>
                          <span className="text-[12px] font-bold text-indigo-600 font-mono whitespace-nowrap">
                            {invAge1_3Amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}元
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1 border-r border-indigo-100/40 last:border-0 px-2">
                        <span className="text-[12px] text-slate-400 font-semibold truncate" title="超期3个月-1年待开发票">超期3个月-1年</span>
                        <div className="flex flex-col">
                          <span className="text-[12px] font-bold text-slate-700 font-mono">{invAge2Count}个</span>
                          <span className="text-[12px] font-bold text-indigo-600 font-mono whitespace-nowrap">
                            {invAge2Amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}元
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1 border-r border-indigo-100/40 last:border-0 px-2">
                        <span className="text-[12px] text-slate-400 font-semibold truncate" title="超期1年-2年待开发票">超期1年-2年</span>
                        <div className="flex flex-col">
                          <span className="text-[12px] font-bold text-slate-700 font-mono">{invAge3Count}个</span>
                          <span className="text-[12px] font-bold text-indigo-600 font-mono whitespace-nowrap">
                            {invAge3Amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}元
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1 last:border-0 pl-2">
                        <span className="text-[12px] text-slate-400 font-semibold truncate" title="超期2年以上待开发票">超期2年以上</span>
                        <div className="flex flex-col">
                          <span className="text-[12px] font-bold text-slate-700 font-mono">{invAge4Count}个</span>
                          <span className="text-[12px] font-bold text-indigo-600 font-mono whitespace-nowrap">
                            {invAge4Amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}元
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>

        </div>

      </div>

      {/* Row 3: 每月认定回款与年度分解目标走势分析图 */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.02)]" id="dashboard_monthly_sales_bars">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-100 pb-4 mb-6 gap-3">
          <div>
            <h3 className="text-sm font-black text-slate-800 flex items-center gap-2">
              <span className="w-1 h-4 bg-blue-600 rounded-xs"></span>
              每月认定回款与年度分解目标走势分析图
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              展示各月份在 2023、2024、2025、2026 年度的认定回款及本月计划对比（单位：元）
            </p>
          </div>

          {/* Chart legends and controller */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-bold text-slate-500">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-blue-300 rounded-2xs inline-block"></span>
              <span>2023年</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-blue-400 rounded-2xs inline-block"></span>
              <span>2024年</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-blue-500 rounded-2xs inline-block"></span>
              <span>2025年</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-emerald-500 rounded-2xs inline-block"></span>
              <span>2026年</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-amber-500 rounded-2xs inline-block"></span>
              <span>本月计划</span>
            </span>
          </div>
        </div>

        {/* Custom Interactive SVG Bar Chart */}
        <div className="relative pt-2" id="canvas_monthly_bars">
          
          {/* Main SVG Container */}
          <div className="h-64 w-full flex items-end justify-between gap-1 sm:gap-2 px-1 md:px-4 border-b border-slate-200">
            {scaledMonthlyBarData.map((item, index) => {
              const isHovered = hoveredMonth === index;

              return (
                <div
                  key={index}
                  className="flex-1 flex flex-col items-center group cursor-pointer h-full justify-end relative"
                  onMouseEnter={() => setHoveredMonth(index)}
                  onMouseLeave={() => setHoveredMonth(null)}
                >
                  
                  {/* Tooltip Card (Positioned Above the Bar) */}
                  {isHovered && (
                    <div className="absolute bottom-[85%] left-1/2 -translate-x-1/2 bg-slate-900 text-white p-3 rounded-lg shadow-xl z-20 w-48 pointer-events-none text-xs border border-slate-700 animate-in fade-in duration-150">
                      <div className="font-bold border-b border-slate-700 pb-1 mb-1.5 text-center text-blue-400">
                        {item.month} 历史与计划对比
                      </div>
                      <div className="flex justify-between py-0.5">
                        <span className="text-slate-400">2023年回款：</span>
                        <span className="font-mono text-blue-300 font-bold">¥{(item.y2023 * 10000).toLocaleString('zh-CN')}元</span>
                      </div>
                      <div className="flex justify-between py-0.5">
                        <span className="text-slate-400">2024年回款：</span>
                        <span className="font-mono text-blue-300 font-bold">¥{(item.y2024 * 10000).toLocaleString('zh-CN')}元</span>
                      </div>
                      <div className="flex justify-between py-0.5">
                        <span className="text-slate-400">2025年回款：</span>
                        <span className="font-mono text-blue-300 font-bold">¥{(item.y2025 * 10000).toLocaleString('zh-CN')}元</span>
                      </div>
                      <div className="flex justify-between py-0.5">
                        <span className="text-slate-400">2026年回款：</span>
                        <span className="font-mono text-emerald-300 font-bold">¥{(item.y2026 * 10000).toLocaleString('zh-CN')}元</span>
                      </div>
                      <div className="flex justify-between border-t border-slate-700 mt-1 pt-1 font-semibold">
                        <span className="text-slate-400">本月计划：</span>
                        <span className="font-mono text-amber-400 font-bold">¥{(item.plan * 10000).toLocaleString('zh-CN')}元</span>
                      </div>
                    </div>
                  )}

                  {/* Grouped Columns */}
                  <div className="w-full flex justify-center items-end gap-0.5 sm:gap-1 max-w-[50px] h-full">
                    {/* 2023 (Light Blue) */}
                    <div
                      className={`w-1.5 rounded-t-xs transition-all duration-300 ${
                        isHovered ? 'bg-blue-400 drop-shadow-[0_0_2px_rgba(147,197,253,0.3)]' : 'bg-blue-300'
                      }`}
                      style={{ height: `${(item.y2023 / maxBarValue) * 80}%` }}
                    ></div>
                    {/* 2024 (Medium Light Blue) */}
                    <div
                      className={`w-1.5 rounded-t-xs transition-all duration-300 ${
                        isHovered ? 'bg-blue-500 drop-shadow-[0_0_2px_rgba(96,165,250,0.3)]' : 'bg-blue-400'
                      }`}
                      style={{ height: `${(item.y2024 / maxBarValue) * 80}%` }}
                    ></div>
                    {/* 2025 (Medium Blue) */}
                    <div
                      className={`w-1.5 rounded-t-xs transition-all duration-300 ${
                        isHovered ? 'bg-blue-600 drop-shadow-[0_0_2px_rgba(37,99,235,0.3)]' : 'bg-blue-500'
                      }`}
                      style={{ height: `${(item.y2025 / maxBarValue) * 80}%` }}
                    ></div>
                    {/* 2026 (Emerald Active) */}
                    <div
                      className={`w-1.5 rounded-t-xs transition-all duration-300 ${
                        isHovered ? 'bg-emerald-600 drop-shadow-[0_0_4px_rgba(16,185,129,0.4)]' : 'bg-emerald-500'
                      }`}
                      style={{ height: `${(item.y2026 / maxBarValue) * 80}%` }}
                    ></div>
                    {/* Plan (Amber) */}
                    <div
                      className={`w-1.5 rounded-t-xs transition-all duration-300 ${
                        isHovered ? 'bg-amber-600 drop-shadow-[0_0_4px_rgba(245,158,11,0.4)]' : 'bg-amber-500'
                      }`}
                      style={{ height: `${(item.plan / maxBarValue) * 80}%` }}
                    ></div>
                  </div>

                  {/* Floating single values overlay info */}
                  {isHovered && (
                    <span className="absolute -top-6 text-[10px] font-mono font-bold text-emerald-600 bg-emerald-50 px-1 py-0.2 rounded shadow-xs z-10 animate-fade duration-100 whitespace-nowrap">
                      ¥{(item.y2026 * 10000).toLocaleString('zh-CN')}元
                    </span>
                  )}

                </div>
              );
            })}
          </div>

          {/* X Axis label display */}
          <div className="flex justify-between gap-1 sm:gap-2 px-1 md:px-4 mt-2 sm:mt-3 text-slate-500 text-xs font-bold font-mono">
            {scaledMonthlyBarData.map((item, index) => (
              <span
                key={index}
                className={`flex-1 text-center transition-colors ${
                  hoveredMonth === index ? 'text-blue-700 font-black' : ''
                }`}
              >
                {item.month}
              </span>
            ))}
          </div>

          {/* Secondary Stats Summary */}
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
            <div className="text-center sm:text-left">
              <span className="text-[10px] text-slate-400 block font-bold">2026年累计已回款金额</span>
              <span className="text-xl font-bold font-mono text-slate-700">¥{activeStats.collectionActual.toLocaleString('zh-CN')}元</span>
            </div>
            <div className="text-center sm:text-left border-y sm:border-y-0 sm:border-x border-slate-200/60 py-2 sm:py-0 sm:px-4">
              <span className="text-[10px] text-slate-400 block font-bold">2026年累计回款计划</span>
              <span className="text-xl font-bold font-mono text-blue-600">¥{activeStats.collectionTarget.toLocaleString('zh-CN')}元</span>
            </div>
            <div className="text-center sm:text-left sm:pl-4">
              <span className="text-[10px] text-slate-400 block font-bold">2026年至今回款达成率</span>
              <span className="text-xl font-bold font-mono text-emerald-600">
                {((activeStats.collectionActual / activeStats.collectionTarget) * 100).toFixed(1)}%
              </span>
            </div>
          </div>



        </div>
      </div>

      {/* Row 4: 月度已签约项目金额与计划对比柱状图 */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.02)]" id="dashboard_visit_line">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-100 pb-4 mb-6 gap-3">
          <div>
            <h3 className="text-sm font-black text-slate-800 flex items-center gap-2">
              <span className="w-1 h-4 bg-indigo-600 rounded-xs"></span>
              月度已签约项目金额与计划对比走势分析图
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              展示各月份在 2023、2024、2025、2026 年度的已签约项目金额及本月计划对比（单位：元）
            </p>
          </div>

          {/* Legends */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-bold text-slate-500">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-indigo-300 rounded-2xs inline-block"></span>
              <span>2023年</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-indigo-400 rounded-2xs inline-block"></span>
              <span>2024年</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-indigo-500 rounded-2xs inline-block"></span>
              <span>2025年</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-emerald-500 rounded-2xs inline-block"></span>
              <span>2026年</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-amber-500 rounded-2xs inline-block"></span>
              <span>本月计划</span>
            </span>
          </div>
        </div>

        {/* Custom Bar Graph with Hover state */}
        <div className="relative pt-2">
          
          {/* Chart Container area */}
          <div className="h-64 w-full flex items-end justify-between gap-1 sm:gap-2 px-1 md:px-4 border-b border-slate-200 relative">
            
            {/* Background horizontal guiding gridlines */}
            <div className="absolute inset-x-0 top-0 h-full flex flex-col justify-between pointer-events-none">
              <div className="w-full border-t border-slate-100"></div>
              <div className="w-full border-t border-slate-100"></div>
              <div className="w-full border-t border-slate-100"></div>
              <div className="w-full border-t border-slate-100"></div>
            </div>

            {scaledMonthlySignedData.map((item, index) => {
              const isHovered = hoveredVisitMonth === index;

              return (
                <div
                  key={index}
                  className="flex-1 flex flex-col items-center group cursor-pointer h-full justify-end relative z-10"
                  onMouseEnter={() => setHoveredVisitMonth(index)}
                  onMouseLeave={() => setHoveredVisitMonth(null)}
                >
                  
                  {/* Tooltip Card for Signed Amounts */}
                  {isHovered && (
                    <div className="absolute bottom-[85%] left-1/2 -translate-x-1/2 bg-slate-900 text-white p-3 rounded-lg shadow-xl z-20 w-48 pointer-events-none text-xs border border-slate-700 animate-in fade-in duration-150">
                      <div className="font-bold border-b border-slate-700 pb-1 mb-1.5 text-center text-indigo-400">
                        {item.month} 签约与计划对比
                      </div>
                      <div className="flex justify-between py-0.5">
                        <span className="text-slate-400">2023年签约：</span>
                        <span className="font-mono text-indigo-300 font-bold">¥{(item.y2023 * 10000).toLocaleString('zh-CN')}元</span>
                      </div>
                      <div className="flex justify-between py-0.5">
                        <span className="text-slate-400">2024年签约：</span>
                        <span className="font-mono text-indigo-300 font-bold">¥{(item.y2024 * 10000).toLocaleString('zh-CN')}元</span>
                      </div>
                      <div className="flex justify-between py-0.5">
                        <span className="text-slate-400">2025年签约：</span>
                        <span className="font-mono text-indigo-300 font-bold">¥{(item.y2025 * 10000).toLocaleString('zh-CN')}元</span>
                      </div>
                      <div className="flex justify-between py-0.5">
                        <span className="text-slate-400">2026年签约：</span>
                        <span className="font-mono text-emerald-300 font-bold">¥{(item.y2026 * 10000).toLocaleString('zh-CN')}元</span>
                      </div>
                      <div className="flex justify-between border-t border-slate-700 mt-1 pt-1 font-semibold">
                        <span className="text-slate-400">本月计划：</span>
                        <span className="font-mono text-amber-400 font-bold">¥{(item.plan * 10000).toLocaleString('zh-CN')}元</span>
                      </div>
                    </div>
                  )}

                  {/* Grouped Columns */}
                  <div className="w-full flex justify-center items-end gap-0.5 sm:gap-1 max-w-[50px] h-full">
                    {/* 2023 (Light Indigo) */}
                    <div
                      className={`w-1.5 rounded-t-xs transition-all duration-300 ${
                        isHovered ? 'bg-indigo-400 drop-shadow-[0_0_2px_rgba(129,140,248,0.3)]' : 'bg-indigo-300'
                      }`}
                      style={{ height: `${(item.y2023 / maxSignedValue) * 80}%` }}
                    ></div>
                    {/* 2024 (Medium Light Indigo) */}
                    <div
                      className={`w-1.5 rounded-t-xs transition-all duration-300 ${
                        isHovered ? 'bg-indigo-500 drop-shadow-[0_0_2px_rgba(99,102,241,0.3)]' : 'bg-indigo-400'
                      }`}
                      style={{ height: `${(item.y2024 / maxSignedValue) * 80}%` }}
                    ></div>
                    {/* 2025 (Medium Indigo) */}
                    <div
                      className={`w-1.5 rounded-t-xs transition-all duration-300 ${
                        isHovered ? 'bg-indigo-600 drop-shadow-[0_0_2px_rgba(79,70,229,0.3)]' : 'bg-indigo-500'
                      }`}
                      style={{ height: `${(item.y2025 / maxSignedValue) * 80}%` }}
                    ></div>
                    {/* 2026 (Emerald Active) */}
                    <div
                      className={`w-1.5 rounded-t-xs transition-all duration-300 ${
                        isHovered ? 'bg-emerald-600 drop-shadow-[0_0_4px_rgba(16,185,129,0.4)]' : 'bg-emerald-500'
                      }`}
                      style={{ height: `${(item.y2026 / maxSignedValue) * 80}%` }}
                    ></div>
                    {/* Plan (Amber) */}
                    <div
                      className={`w-1.5 rounded-t-xs transition-all duration-300 ${
                        isHovered ? 'bg-amber-600 drop-shadow-[0_0_4px_rgba(245,158,11,0.4)]' : 'bg-amber-500'
                      }`}
                      style={{ height: `${(item.plan / maxSignedValue) * 80}%` }}
                    ></div>
                  </div>

                  {/* Floating single values overlay info */}
                  {isHovered && (
                    <span className="absolute -top-6 text-[10px] font-mono font-bold text-emerald-600 bg-emerald-50 px-1 py-0.2 rounded shadow-xs z-10 animate-fade duration-100 whitespace-nowrap">
                      ¥{(item.y2026 * 10000).toLocaleString('zh-CN')}元
                    </span>
                  )}

                </div>
              );
            })}
          </div>

          {/* X Axis labels */}
          <div className="flex justify-between px-1 md:px-4 mt-2 sm:mt-3 text-slate-500 text-xs font-bold font-mono">
            {scaledMonthlySignedData.map((item, index) => (
              <span
                key={index}
                className={`flex-1 text-center transition-colors ${
                  hoveredVisitMonth === index ? 'text-indigo-700 font-black' : ''
                }`}
              >
                {item.month}
              </span>
            ))}
          </div>

          {/* Secondary Stats Summary */}
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100 mt-4">
            <div className="text-center sm:text-left">
              <span className="text-[10px] text-slate-400 block font-bold">2026年累计已签约金额</span>
              <span className="text-xl font-bold font-mono text-slate-700">¥{((scaledMonthlySignedData.reduce((acc, d) => acc + d.y2026, 0)) * 10000).toLocaleString('zh-CN')}元</span>
            </div>
            <div className="text-center sm:text-left border-y sm:border-y-0 sm:border-x border-slate-200/60 py-2 sm:py-0 sm:px-4">
              <span className="text-[10px] text-slate-400 block font-bold">2026年累计签约计划</span>
              <span className="text-xl font-bold font-mono text-indigo-700">¥{(50000000).toLocaleString('zh-CN')}元</span>
            </div>
            <div className="text-center sm:text-left sm:pl-4">
              <span className="text-[10px] text-slate-400 block font-bold">2026年至今签约达成率</span>
              <span className="text-xl font-bold font-mono text-emerald-600">
                {((scaledMonthlySignedData.reduce((acc, d) => acc + d.y2026, 0) * 10000 / 50000000) * 100).toFixed(1)}%
              </span>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};
