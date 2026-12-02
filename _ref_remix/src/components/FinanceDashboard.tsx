/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  Coins,
  TrendingUp,
  Percent,
  Briefcase,
  CheckCircle,
  Clock,
  AlertCircle,
  Receipt,
  BarChart3,
  Target
} from 'lucide-react';
import { MenuItem } from '../types';

interface FinanceDashboardProps {
  setCurrentMenu: (menu: MenuItem) => void;
  setShowOnlyOverduePayment: (val: boolean) => void;
}

export const FinanceDashboard: React.FC<FinanceDashboardProps> = ({
  setCurrentMenu,
  setShowOnlyOverduePayment
}) => {
  // Year filter selection
  const [selectedYear, setSelectedYear] = useState<'2026' | '2025' | '2024'>('2026');
  // Regional unit selection
  const [selectedRegion, setSelectedRegion] = useState<'chuanzang' | 'sichuan' | 'xizang'>('chuanzang');

  // Mapping of regions to labels and local sales representatives
  const regionInfo = {
    chuanzang: { label: '川藏区域', sales: '郭晓燕' },
    sichuan: { label: '四川区域', sales: '郭晓燕' },
    xizang: { label: '西藏区域', sales: '强巴赤列' }
  };

  // State for chart tooltips or hovering interactive elements
  const [hoveredMonth, setHoveredMonth] = useState<number | null>(null);
  const [hoveredAgeIndex, setHoveredAgeIndex] = useState<number | null>(null);
  const [animProgress, setAnimProgress] = useState(0);

  // Smooth ease-out mount animation
  useEffect(() => {
    let animationFrameId: number;
    const duration = 800;
    const startTime = performance.now();

    const animate = (timestamp: number) => {
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = progress * (2 - progress); // Ease out quad
      setAnimProgress(ease);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [selectedYear, selectedRegion]); // Re-trigger smooth transitions on filter changes!

  // Financial datasets partitioned by Region and Year
  const financeStats = {
    chuanzang: {
      '2026': {
        totalBudget: 538956281.00,
        receivedCollection: 312756281.00,
        pendingCollection: 226200000.00,
        overdueCollection: 34080000.00,
        pendingInvoice: 191100000.00,
        collectionTarget: 450000000.00,
        invoiceTarget: 400000000.00,
        invoiceCompleted: 208900000.00,
        // Monthly actual vs planned collections (in ten thousands CNY)
        monthlyFlow: [
          { month: '1月', plan: 1800, actual: 1650 },
          { month: '2月', plan: 1200, actual: 1100 },
          { month: '3月', plan: 2500, actual: 2800 },
          { month: '4月', plan: 3200, actual: 3500 },
          { month: '5月', plan: 2200, actual: 2100 },
          { month: '6月', plan: 4500, actual: 4800 },
          { month: '7月', plan: 3000, actual: 2900 },
          { month: '8月', plan: 2800, actual: 2600 },
          { month: '9月', plan: 3500, actual: 3800 },
          { month: '10月', plan: 4200, actual: 4000 },
          { month: '11月', plan: 5000, actual: 1200 }, // Current period
          { month: '12月', plan: 6000, actual: 800 }
        ],
        // Overdue breakdown (Aging analysis)
        agingData: [
          { range: '1-30天', amount: 12000000, color: 'bg-amber-400' },
          { range: '31-90天', amount: 10500000, color: 'bg-amber-500' },
          { range: '91-180天', amount: 7380000, color: 'bg-orange-500' },
          { range: '181-365天', amount: 3200000, color: 'bg-red-500' },
          { range: '1年以上', amount: 1000000, color: 'bg-red-700' }
        ],
        // Top client pending
        topClients: [
          { name: '成都高新公安', pending: 85000000, progress: 85 },
          { name: '太原数据局', pending: 45000000, progress: 65 },
          { name: '邯郸网信办', pending: 35200000, progress: 55 },
          { name: '西安科创委', pending: 28000000, progress: 45 },
          { name: '德阳政务中心', pending: 18000000, progress: 30 }
        ]
      },
      '2025': {
        totalBudget: 420000000.00,
        receivedCollection: 380000000.00,
        pendingCollection: 40000000.00,
        overdueCollection: 12000000.00,
        pendingInvoice: 35000000.00,
        collectionTarget: 390000000.00,
        invoiceTarget: 360000000.00,
        invoiceCompleted: 325000000.00,
        monthlyFlow: [
          { month: '1月', plan: 1500, actual: 1550 },
          { month: '2月', plan: 1000, actual: 1050 },
          { month: '3月', plan: 2200, actual: 2300 },
          { month: '4月', plan: 2800, actual: 2900 },
          { month: '5月', plan: 2000, actual: 2050 },
          { month: '6月', plan: 4000, actual: 4100 },
          { month: '7月', plan: 2800, actual: 2850 },
          { month: '8月', plan: 2500, actual: 2550 },
          { month: '9月', plan: 3200, actual: 3300 },
          { month: '10月', plan: 3800, actual: 3950 },
          { month: '11月', plan: 4500, actual: 4600 },
          { month: '12月', plan: 5500, actual: 5700 }
        ],
        agingData: [
          { range: '1-30天', amount: 5000000, color: 'bg-amber-400' },
          { range: '31-90天', amount: 3500000, color: 'bg-amber-500' },
          { range: '91-180天', amount: 2000000, color: 'bg-orange-500' },
          { range: '181-365天', amount: 1000000, color: 'bg-red-500' },
          { range: '1年以上', amount: 500000, color: 'bg-red-700' }
        ],
        topClients: [
          { name: '成都高新公安', pending: 15000000, progress: 40 },
          { name: '太原数据局', pending: 10000000, progress: 30 },
          { name: '邯郸网信办', pending: 8000000, progress: 24 },
          { name: '西安科创委', pending: 5000000, progress: 15 },
          { name: '德阳政务中心', pending: 2000000, progress: 8 }
        ]
      },
      '2024': {
        totalBudget: 350000000.00,
        receivedCollection: 345000000.00,
        pendingCollection: 5000000.00,
        overdueCollection: 0.00,
        pendingInvoice: 2000000.00,
        collectionTarget: 340000000.00,
        invoiceTarget: 320000000.00,
        invoiceCompleted: 318000000.00,
        monthlyFlow: [
          { month: '1月', plan: 1200, actual: 1250 },
          { month: '2月', plan: 800, actual: 820 },
          { month: '3月', plan: 1800, actual: 1850 },
          { month: '4月', plan: 2200, actual: 2250 },
          { month: '5月', plan: 1600, actual: 1620 },
          { month: '6月', plan: 3500, actual: 3550 },
          { month: '7月', plan: 2200, actual: 2250 },
          { month: '8月', plan: 2000, actual: 2020 },
          { month: '9月', plan: 2800, actual: 2850 },
          { month: '10月', plan: 3200, actual: 3250 },
          { month: '11月', plan: 3800, actual: 3850 },
          { month: '12月', plan: 4800, actual: 4900 }
        ],
        agingData: [
          { range: '1-30天', amount: 0, color: 'bg-amber-400' },
          { range: '31-90天', amount: 0, color: 'bg-amber-500' },
          { range: '91-180天', amount: 0, color: 'bg-orange-500' },
          { range: '181-365天', amount: 0, color: 'bg-red-500' },
          { range: '1年以上', amount: 0, color: 'bg-red-700' }
        ],
        topClients: [
          { name: '成都高新公安', pending: 2000000, progress: 10 },
          { name: '太原数据局', pending: 1500000, progress: 8 },
          { name: '邯郸网信办', pending: 1000000, progress: 5 },
          { name: '西安科创委', pending: 500000, progress: 2 },
          { name: '德阳政务中心', pending: 0, progress: 0 }
        ]
      }
    },
    sichuan: {
      '2026': {
        totalBudget: 380000000.00,
        receivedCollection: 220000000.00,
        pendingCollection: 160000000.00,
        overdueCollection: 24000000.00,
        pendingInvoice: 140000000.00,
        collectionTarget: 320000000.00,
        invoiceTarget: 280000000.00,
        invoiceCompleted: 150000000.00,
        monthlyFlow: [
          { month: '1月', plan: 1200, actual: 1100 },
          { month: '2月', plan: 800, actual: 750 },
          { month: '3月', plan: 1800, actual: 1900 },
          { month: '4月', plan: 2200, actual: 2400 },
          { month: '5月', plan: 1500, actual: 1400 },
          { month: '6月', plan: 3200, actual: 3400 },
          { month: '7月', plan: 2000, actual: 1900 },
          { month: '8月', plan: 1800, actual: 1700 },
          { month: '9月', plan: 2500, actual: 2700 },
          { month: '10月', plan: 3000, actual: 2800 },
          { month: '11月', plan: 3500, actual: 800 },
          { month: '12月', plan: 4500, actual: 500 }
        ],
        agingData: [
          { range: '1-30天', amount: 8000000, color: 'bg-amber-400' },
          { range: '31-90天', amount: 7500000, color: 'bg-amber-500' },
          { range: '91-180天', amount: 5000000, color: 'bg-orange-500' },
          { range: '181-365天', amount: 2500000, color: 'bg-red-500' },
          { range: '1年以上', amount: 1000000, color: 'bg-red-700' }
        ],
        topClients: [
          { name: '成都高新公安', pending: 85000000, progress: 85 },
          { name: '德阳政务中心', pending: 18000000, progress: 35 },
          { name: '绵阳高新办', pending: 15000000, progress: 30 },
          { name: '宜宾数字港', pending: 12000000, progress: 24 },
          { name: '乐山交通局', pending: 8000000, progress: 16 }
        ]
      },
      '2025': {
        totalBudget: 300000000.00,
        receivedCollection: 280000000.00,
        pendingCollection: 20000000.00,
        overdueCollection: 5000000.00,
        pendingInvoice: 18000000.00,
        collectionTarget: 290000000.00,
        invoiceTarget: 270000000.00,
        invoiceCompleted: 255000000.00,
        monthlyFlow: [
          { month: '1月', plan: 1000, actual: 1050 },
          { month: '2月', plan: 700, actual: 720 },
          { month: '3月', plan: 1500, actual: 1600 },
          { month: '4月', plan: 2000, actual: 2050 },
          { month: '5月', plan: 1400, actual: 1420 },
          { month: '6月', plan: 2800, actual: 2900 },
          { month: '7月', plan: 1800, actual: 1820 },
          { month: '8月', plan: 1600, actual: 1650 },
          { month: '9月', plan: 2200, actual: 2250 },
          { month: '10月', plan: 2600, actual: 2700 },
          { month: '11月', plan: 3200, actual: 3300 },
          { month: '12月', plan: 4000, actual: 4100 }
        ],
        agingData: [
          { range: '1-30天', amount: 2000000, color: 'bg-amber-400' },
          { range: '31-90天', amount: 1500000, color: 'bg-amber-500' },
          { range: '91-180天', amount: 1000000, color: 'bg-orange-500' },
          { range: '181-365天', amount: 500000, color: 'bg-red-500' },
          { range: '1年以上', amount: 0, color: 'bg-red-700' }
        ],
        topClients: [
          { name: '成都高新公安', pending: 10000000, progress: 30 },
          { name: '德阳政务中心', pending: 3000000, progress: 10 },
          { name: '绵阳高新办', pending: 2500000, progress: 8 },
          { name: '宜宾数字港', pending: 2000000, progress: 6 },
          { name: '乐山交通局', pending: 1000000, progress: 3 }
        ]
      },
      '2024': {
        totalBudget: 250000000.00,
        receivedCollection: 247000000.00,
        pendingCollection: 3000000.00,
        overdueCollection: 0,
        pendingInvoice: 1000000.00,
        collectionTarget: 240000000.00,
        invoiceTarget: 230000000.00,
        invoiceCompleted: 228000000.00,
        monthlyFlow: [
          { month: '1月', plan: 800, actual: 820 },
          { month: '2月', plan: 600, actual: 610 },
          { month: '3月', plan: 1200, actual: 1230 },
          { month: '4月', plan: 1600, actual: 1620 },
          { month: '5月', plan: 1100, actual: 1120 },
          { month: '6月', plan: 2200, actual: 2240 },
          { month: '7月', plan: 1500, actual: 1510 },
          { month: '8月', plan: 1300, actual: 1320 },
          { month: '9月', plan: 1800, actual: 1820 },
          { month: '10月', plan: 2100, actual: 2130 },
          { month: '11月', plan: 2600, actual: 2620 },
          { month: '12月', plan: 3300, actual: 3350 }
        ],
        agingData: [
          { range: '1-30天', amount: 0, color: 'bg-amber-400' },
          { range: '31-90天', amount: 0, color: 'bg-amber-500' },
          { range: '91-180天', amount: 0, color: 'bg-orange-500' },
          { range: '181-365天', amount: 0, color: 'bg-red-500' },
          { range: '1年以上', amount: 0, color: 'bg-red-700' }
        ],
        topClients: [
          { name: '成都高新公安', pending: 1500000, progress: 8 },
          { name: '德阳政务中心', pending: 500000, progress: 3 },
          { name: '绵阳高新办', pending: 400000, progress: 2 },
          { name: '宜宾数字港', pending: 300000, progress: 1 },
          { name: '乐山交通局', pending: 100000, progress: 0.5 }
        ]
      }
    },
    xizang: {
      '2026': {
        totalBudget: 158956281.00,
        receivedCollection: 92756281.00,
        pendingCollection: 66200000.00,
        overdueCollection: 10080000.00,
        pendingInvoice: 51100000.00,
        collectionTarget: 130000000.00,
        invoiceTarget: 120000000.00,
        invoiceCompleted: 58900000.00,
        monthlyFlow: [
          { month: '1月', plan: 600, actual: 550 },
          { month: '2月', plan: 400, actual: 350 },
          { month: '3月', plan: 700, actual: 900 },
          { month: '4月', plan: 1000, actual: 1100 },
          { month: '5月', plan: 700, actual: 700 },
          { month: '6月', plan: 1300, actual: 1400 },
          { month: '7月', plan: 1000, actual: 1000 },
          { month: '8月', plan: 1000, actual: 900 },
          { month: '9月', plan: 1000, actual: 1100 },
          { month: '10月', plan: 1200, actual: 1200 },
          { month: '11月', plan: 1500, actual: 400 },
          { month: '12月', plan: 1500, actual: 300 }
        ],
        agingData: [
          { range: '1-30天', amount: 4000000, color: 'bg-amber-400' },
          { range: '31-90天', amount: 3000000, color: 'bg-amber-500' },
          { range: '91-180天', amount: 2380000, color: 'bg-orange-500' },
          { range: '181-365天', amount: 700000, color: 'bg-red-500' },
          { range: '1年以上', amount: 0, color: 'bg-red-700' }
        ],
        topClients: [
          { name: '拉萨数据中心', pending: 35000000, progress: 75 },
          { name: '日喀则网信办', pending: 18200000, progress: 50 },
          { name: '林芝科技厅', pending: 10000000, progress: 30 },
          { name: '山南公安局', pending: 3000000, progress: 10 },
          { name: '阿里交通局', pending: 0, progress: 0 }
        ]
      },
      '2025': {
        totalBudget: 120000000.00,
        receivedCollection: 100000000.00,
        pendingCollection: 20000000.00,
        overdueCollection: 7000000.00,
        pendingInvoice: 17000000.00,
        collectionTarget: 100000000.00,
        invoiceTarget: 90000000.00,
        invoiceCompleted: 70000000.00,
        monthlyFlow: [
          { month: '1月', plan: 500, actual: 500 },
          { month: '2月', plan: 300, actual: 330 },
          { month: '3月', plan: 700, actual: 700 },
          { month: '4月', plan: 800, actual: 850 },
          { month: '5月', plan: 600, actual: 630 },
          { month: '6月', plan: 1200, actual: 1200 },
          { month: '7月', plan: 1000, actual: 1030 },
          { month: '8月', plan: 900, actual: 900 },
          { month: '9月', plan: 1000, actual: 1050 },
          { month: '10月', plan: 1200, actual: 1250 },
          { month: '11月', plan: 1300, actual: 1300 },
          { month: '12月', plan: 1500, actual: 1600 }
        ],
        agingData: [
          { range: '1-30天', amount: 3000000, color: 'bg-amber-400' },
          { range: '31-90天', amount: 2000000, color: 'bg-amber-500' },
          { range: '91-180天', amount: 1000000, color: 'bg-orange-500' },
          { range: '181-365天', amount: 500000, color: 'bg-red-500' },
          { range: '1年以上', amount: 500000, color: 'bg-red-700' }
        ],
        topClients: [
          { name: '拉萨数据中心', pending: 10000000, progress: 40 },
          { name: '日喀则网信办', pending: 6000000, progress: 24 },
          { name: '林芝科技厅', pending: 3000000, progress: 12 },
          { name: '山南公安局', pending: 1000000, progress: 4 },
          { name: '阿里交通局', pending: 0, progress: 0 }
        ]
      },
      '2024': {
        totalBudget: 100000000.00,
        receivedCollection: 98000000.00,
        pendingCollection: 2000000.00,
        overdueCollection: 0,
        pendingInvoice: 1000000.00,
        collectionTarget: 100000000.00,
        invoiceTarget: 90000000.00,
        invoiceCompleted: 90000000.00,
        monthlyFlow: [
          { month: '1月', plan: 400, actual: 430 },
          { month: '2月', plan: 200, actual: 210 },
          { month: '3月', plan: 600, actual: 620 },
          { month: '4月', plan: 600, actual: 630 },
          { month: '5月', plan: 500, actual: 500 },
          { month: '13月', plan: 1300, actual: 1310 }, // Note 12-month boundary
          { month: '7月', plan: 700, actual: 740 },
          { month: '8月', plan: 700, actual: 700 },
          { month: '9月', plan: 1000, actual: 1030 },
          { month: '10月', plan: 1100, actual: 1120 },
          { month: '11月', plan: 1200, actual: 1230 },
          { month: '12月', plan: 1500, actual: 1550 }
        ],
        agingData: [
          { range: '1-30天', amount: 0, color: 'bg-amber-400' },
          { range: '31-90天', amount: 0, color: 'bg-amber-500' },
          { range: '91-180天', amount: 0, color: 'bg-orange-500' },
          { range: '181-365天', amount: 0, color: 'bg-red-500' },
          { range: '1年以上', amount: 0, color: 'bg-red-700' }
        ],
        topClients: [
          { name: '拉萨数据中心', pending: 1000000, progress: 5 },
          { name: '日喀则网信办', pending: 500000, progress: 3 },
          { name: '林芝科技厅', pending: 500000, progress: 3 },
          { name: '山南公安局', pending: 0, progress: 0 },
          { name: '阿里交通局', pending: 0, progress: 0 }
        ]
      }
    }
  };

  const regionStats = {
    chuanzang: {
      '2026': {
        signingTarget: 50000000,
        signingActual: 22000000,
        collectionTarget: 45000000,
        collectionActual: 28200000,
      },
      '2025': {
        signingTarget: 42000000,
        signingActual: 40500000,
        collectionTarget: 38000000,
        collectionActual: 36800000,
      },
      '2024': {
        signingTarget: 36000000,
        signingActual: 35500000,
        collectionTarget: 33000000,
        collectionActual: 32400000,
      }
    },
    sichuan: {
      '2026': {
        signingTarget: 35000000,
        signingActual: 23200000,
        collectionTarget: 31500000,
        collectionActual: 20100000,
      },
      '2025': {
        signingTarget: 29400000,
        signingActual: 28350000,
        collectionTarget: 26600000,
        collectionActual: 25760000,
      },
      '2024': {
        signingTarget: 25200000,
        signingActual: 24850000,
        collectionTarget: 23100000,
        collectionActual: 22680000,
      }
    },
    xizang: {
      '2026': {
        signingTarget: 15000000,
        signingActual: 9600000,
        collectionTarget: 13500000,
        collectionActual: 8100000,
      },
      '2025': {
        signingTarget: 12600000,
        signingActual: 12150000,
        collectionTarget: 11400000,
        collectionActual: 11040000,
      },
      '2024': {
        signingTarget: 10800000,
        signingActual: 10650000,
        collectionTarget: 9900000,
        collectionActual: 9720000,
      }
    }
  };

  const currentStats = financeStats[selectedRegion][selectedYear];
  const activeStats = regionStats[selectedRegion][selectedYear];

  // Animated state calculators
  const animatedFloatValue = (target: number) => {
    return target * animProgress;
  };

  const formatCustomYuan = (num: number) => {
    return `¥${num.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}元`;
  };

  const formatTenThousandYuan = (cents: number) => {
    return `¥${(cents / 10000).toLocaleString('zh-CN', { maximumFractionDigits: 1 })}万`;
  };

  // Helper to compute quarterly targets breakdown (styled like BusinessDashboard)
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

  // Calculate circular stroke values for Green gauge (Collection progress)
  const collectionAchievementRate = Math.min(100, (activeStats.collectionActual / activeStats.collectionTarget) * 100);
  const collectionProgress = collectionAchievementRate * animProgress;
  const collectionBreakdown = getQuarterlyBreakdown(collectionProgress);

  const isCollectionActiveQ1 = collectionProgress <= 10;
  const isCollectionActiveQ2 = collectionProgress > 10 && collectionProgress <= 25;
  const isCollectionActiveQ3 = collectionProgress > 25 && collectionProgress <= 55;
  const isCollectionActiveQ4 = collectionProgress > 55;

  // Calculate circular stroke values for Blue gauge (Signing progress)
  const signingAchievementRate = Math.min(100, (activeStats.signingActual / activeStats.signingTarget) * 100);
  const signingProgress = signingAchievementRate * animProgress;
  const signingBreakdown = getQuarterlyBreakdown(signingProgress);

  const isSigningActiveQ1 = signingProgress <= 10;
  const isSigningActiveQ2 = signingProgress > 10 && signingProgress <= 25;
  const isSigningActiveQ3 = signingProgress > 25 && signingProgress <= 55;
  const isSigningActiveQ4 = signingProgress > 55;

  const radius = 50;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="p-6 flex flex-col gap-6 bg-[#F8FAFC] grow overflow-y-auto selection:bg-blue-100 selection:text-blue-800" id="finance_dashboard_view">
      
      {/* Dashboard Top Header Control Panel */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-5 rounded-xl border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-blue-50 text-blue-600 rounded-lg">
              <Coins className="w-5 h-5" />
            </span>
            <h1 className="text-lg font-bold text-slate-800 tracking-tight">财务综合统计看板</h1>
          </div>
          <p className="text-[13px] text-slate-400 mt-1">
            全景展示指定统计单元本年度的项目合同金额、已回金进度、超期未回账龄及开票进度。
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

          {/* Region selector select box */}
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

          {/* Year select box */}
          <div className="flex items-center gap-2">
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value as any)}
              className="text-xs font-bold text-slate-700 bg-white border border-slate-200 hover:border-slate-300 rounded-lg px-3 py-1.5 shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none cursor-pointer transition-all"
            >
              <option value="2026">2026年度</option>
              <option value="2025">2025年度</option>
              <option value="2024">2024年度</option>
            </select>
          </div>
        </div>
      </div>

      {/* Row 1: Core Financial Stats (4 Cards) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Card 1: 项目总金额 */}
        <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.01)] hover:shadow-md transition-shadow flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <span className="text-xs font-semibold text-slate-400">项目金额合计</span>
            <span className="p-1 bg-slate-50 text-slate-400 rounded">
              <Briefcase className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-4">
            <h3 
              onClick={() => setCurrentMenu(MenuItem.ProjList)}
              className="text-base md:text-lg font-bold text-slate-900 font-mono tracking-tight break-all cursor-pointer hover:text-blue-600 transition-colors"
              title="点击打开已签约项目页面"
            >
              {formatCustomYuan(animatedFloatValue(currentStats.totalBudget))}
            </h3>
            <div className="h-5"></div>
          </div>
        </div>

        {/* Card 2: 待回款金额 */}
        <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.01)] hover:shadow-md transition-shadow flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <span className="text-xs font-semibold text-slate-400">待回款金额合计</span>
            <span className="p-1 bg-rose-50 text-rose-500 rounded">
              <Clock className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-4">
            <h3 
              onClick={() => setCurrentMenu(MenuItem.PaymentPendingList)}
              className="text-base md:text-lg font-bold text-rose-600 font-mono tracking-tight break-all cursor-pointer hover:text-rose-700 transition-colors"
              title="点击打开待回款项目页面"
            >
              {formatCustomYuan(animatedFloatValue(currentStats.pendingCollection))}
            </h3>
            <div className="flex items-center gap-1.5 mt-2">
              <button
                onClick={() => {
                  setShowOnlyOverduePayment(true);
                  setCurrentMenu(MenuItem.PaymentPendingList);
                }}
                className="text-[10px] text-rose-500 font-extrabold flex items-center gap-1 bg-rose-50 hover:bg-rose-100 px-2 py-0.5 rounded border border-rose-100/80 transition-all cursor-pointer"
                title="点击打开待回款项目并只显示超期项目"
              >
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                已超期未回: {formatTenThousandYuan(animatedFloatValue(currentStats.overdueCollection))}
              </button>
            </div>
          </div>
        </div>

        {/* Card 3: 待开发票金额 */}
        <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.01)] hover:shadow-md transition-shadow flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <span className="text-xs font-semibold text-slate-400">待开发票金额</span>
            <span className="p-1 bg-blue-50 text-blue-500 rounded">
              <Receipt className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-4">
            <h3 
              onClick={() => setCurrentMenu(MenuItem.InvoicePendingList)}
              className="text-base md:text-lg font-bold text-blue-600 font-mono tracking-tight break-all cursor-pointer hover:text-blue-700 transition-colors"
              title="点击打开待开发票页面"
            >
              {formatCustomYuan(animatedFloatValue(currentStats.pendingInvoice))}
            </h3>
            <div className="h-5"></div>
          </div>
        </div>

        {/* Card 4: 已回款总金额 */}
        <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.01)] hover:shadow-md transition-shadow flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <span className="text-xs font-semibold text-slate-400">已回款总金额</span>
            <span className="p-1 bg-emerald-50 text-emerald-600 rounded">
              <CheckCircle className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-4">
            <h3 
              onClick={() => setCurrentMenu(MenuItem.PaymentCompletedList)}
              className="text-base md:text-lg font-bold text-emerald-600 font-mono tracking-tight break-all cursor-pointer hover:text-emerald-750 transition-colors"
              title="点击打开已回款台账页面"
            >
              {formatCustomYuan(animatedFloatValue(currentStats.receivedCollection))}
            </h3>
            <div className="h-5"></div>
          </div>
        </div>
      </div>

      {/* Row 2: Targets Gauge Circles (using style of BusinessDashboard targets cards) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" id="finance_row_targets">
        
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
                <span className="text-2xl font-black text-slate-800 font-mono tracking-tighter">
                  {collectionProgress.toFixed(1)}%
                </span>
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
                <span className="text-2xl font-black text-slate-800 font-mono tracking-tighter">
                  {signingProgress.toFixed(1)}%
                </span>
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

      {/* Row 3: Monthly Collection Plan vs Actual Trend Chart */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-[0_1px_4px_rgba(0,0,0,0.02)]">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2">
            <span className="p-1 bg-blue-50 text-blue-600 rounded">
              <BarChart3 className="w-4 h-4" />
            </span>
            <span className="text-xs font-bold text-slate-800">月度资金流动对账趋势 (计划 vs 实际到账)</span>
          </div>
          <div className="flex items-center gap-3 text-[11px] font-semibold">
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 bg-slate-300 rounded-xs"></div>
              <span className="text-slate-500">计划回款额</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 bg-[#10b981] rounded-xs"></div>
              <span className="text-slate-500">实际已到账</span>
            </div>
          </div>
        </div>

        {/* Custom SVG Bar Chart */}
        <div className="h-64 w-full relative pt-4 select-none">
          {/* Background horizontal guiding lines */}
          <div className="absolute inset-x-0 top-4 bottom-8 flex flex-col justify-between">
            {[1, 2, 3, 4].map((idx) => (
              <div key={idx} className="w-full border-t border-dashed border-slate-100 h-px"></div>
            ))}
          </div>

          {/* Core Chart Bars wrapper */}
          <div className="absolute inset-x-4 top-4 bottom-8 flex items-end justify-between z-10">
            {currentStats.monthlyFlow.map((flow, idx) => {
              const maxVal = 7000; // Let's set max scale limit to 7000万
              const planHeight = `${(flow.plan / maxVal) * 100 * animProgress}%`;
              const actualHeight = `${(flow.actual / maxVal) * 100 * animProgress}%`;

              return (
                <div 
                  key={idx} 
                  className="flex flex-col items-center flex-1 h-full justify-end group cursor-pointer relative"
                  onMouseEnter={() => setHoveredMonth(idx)}
                  onMouseLeave={() => setHoveredMonth(null)}
                >
                  {/* Tooltip on hovering a month bar */}
                  {hoveredMonth === idx && (
                    <div className="absolute bottom-[calc(100%-8px)] mb-2 bg-slate-900/95 text-white p-2.5 rounded-lg shadow-2xl z-50 text-[10px] flex flex-col gap-1 w-28 pointer-events-none transition-all scale-105">
                      <span className="font-bold border-b border-white/20 pb-1 text-center text-slate-300">{flow.month}</span>
                      <div className="flex justify-between mt-0.5 font-mono">
                        <span className="text-slate-400">计划:</span>
                        <span className="font-extrabold">¥{flow.plan}万</span>
                      </div>
                      <div className="flex justify-between font-mono">
                        <span className="text-emerald-400">到账:</span>
                        <span className="font-extrabold text-emerald-400">¥{flow.actual}万</span>
                      </div>
                    </div>
                  )}

                  {/* Dual Bars side-by-side */}
                  <div className="flex items-end gap-1.5 h-full w-full justify-center">
                    {/* Plan Bar */}
                    <div 
                      style={{ height: planHeight }} 
                      className="w-3 bg-slate-200 hover:bg-slate-300 rounded-t-sm transition-all duration-300 group-hover:scale-x-110"
                    ></div>
                    {/* Actual Bar */}
                    <div 
                      style={{ height: actualHeight }} 
                      className="w-3 bg-emerald-500 hover:bg-emerald-600 rounded-t-sm transition-all duration-300 group-hover:scale-x-110"
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Month labels footer row */}
          <div className="absolute inset-x-4 bottom-0 h-6 flex justify-between items-center text-[11px] font-bold text-slate-400">
            {currentStats.monthlyFlow.map((flow, idx) => (
              <span key={idx} className="flex-1 text-center font-mono">{flow.month}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Row 4: Overdue Aging & Top Client breakdown (Bento Row) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Card 1: Overdue Age Analysis (超期未回款账龄分析) */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-[0_1px_4px_rgba(0,0,0,0.02)] flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="p-1 bg-red-50 text-red-500 rounded">
                <AlertCircle className="w-4 h-4" />
              </span>
              <span className="text-xs font-bold text-slate-800">超期未回款账龄构成分析</span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              精细化账龄结构分析，防范坏账风险，高亮关注逾期180天以上的重点项目包。
            </p>
          </div>

          {/* Horizontal multi-segments progression bar */}
          <div className="mt-6">
            <div className="text-[10px] font-semibold text-slate-400 mb-1 text-right">
              总计逾期未回额：
              <span className="font-mono font-bold text-red-600 text-[13px]">
                {formatCustomYuan(animatedFloatValue(currentStats.overdueCollection))}
              </span>
            </div>
            <div className="w-full bg-slate-100 h-4 rounded-lg overflow-hidden flex shadow-inner">
              {currentStats.agingData.map((age, idx) => {
                const proportion = currentStats.overdueCollection <= 0 ? 0 : (age.amount / currentStats.overdueCollection) * 100;
                return (
                  <div
                    key={idx}
                    style={{ width: `${proportion * animProgress}%` }}
                    className={`${age.color} h-full transition-all duration-500 hover:opacity-90 relative cursor-pointer`}
                    title={`${age.range}: ${formatTenThousandYuan(age.amount)} (${proportion.toFixed(1)}%)`}
                    onMouseEnter={() => setHoveredAgeIndex(idx)}
                    onMouseLeave={() => setHoveredAgeIndex(null)}
                  />
                );
              })}
            </div>
          </div>

          {/* Aging details List Grid */}
          <div className="mt-5 grid grid-cols-2 sm:grid-cols-5 gap-2 pt-3 border-t border-slate-100">
            {currentStats.agingData.map((age, idx) => {
              const proportion = currentStats.overdueCollection <= 0 ? 0 : (age.amount / currentStats.overdueCollection) * 100;
              return (
                <div 
                  key={idx} 
                  className={`p-2 rounded-lg border text-center transition-all ${
                    hoveredAgeIndex === idx ? 'bg-slate-50 border-slate-300 shadow-xs scale-105' : 'bg-slate-50/50 border-slate-100'
                  }`}
                >
                  <span className="text-[10px] text-slate-500 font-bold block truncate">{age.range}</span>
                  <span className="text-[11px] font-mono font-black text-slate-800 block mt-1">
                    {formatTenThousandYuan(animatedFloatValue(age.amount))}
                  </span>
                  <span className="text-[9px] font-mono text-slate-400 block mt-0.5">
                    {proportion.toFixed(1)}%
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Card 2: 大额待回款客户排名 */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-[0_1px_4px_rgba(0,0,0,0.02)] flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="p-1 bg-amber-50 text-amber-600 rounded">
                <TrendingUp className="w-4 h-4" />
              </span>
              <span className="text-xs font-bold text-slate-800">大额待收回账款客户 Top 5</span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              对各地区 or 核心行业挂账待清退的重难点项目大客户进行全口径对账追踪。
            </p>
          </div>

          <div className="mt-4 flex flex-col gap-3.5">
            {currentStats.topClients.map((client, idx) => (
              <div key={idx} className="flex flex-col gap-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-700 flex items-center gap-1.5">
                    <span className="w-4 h-4 flex items-center justify-center rounded-full bg-slate-100 text-[10px] font-black text-slate-400 font-mono">
                      {idx + 1}
                    </span>
                    {client.name}
                  </span>
                  <span className="font-mono font-bold text-slate-900">
                    {formatCustomYuan(animatedFloatValue(client.pending))}
                  </span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div 
                    style={{ width: `${client.progress * animProgress}%` }} 
                    className="h-full bg-blue-500 rounded-full transition-all duration-500"
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
