/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  Search, 
  RotateCcw, 
  Eye, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  ChevronDown,
  Briefcase, 
  FileText, 
  FilePenLine, 
  ShoppingCart, 
  Receipt, 
  Users, 
  CalendarRange, 
  BarChart3, 
  Calculator,
  UserCheck2,
  TrendingUp,
  MapPin,
  Clock,
  Activity,
  CheckCircle,
  AlertCircle,
  Target,
  Layers,
  Check,
  Coins,
  Plus,
  ArrowLeft,
  Contact,
  Pencil,
  History
} from 'lucide-react';
import { MenuItem } from '../types';

export interface TreeOption {
  id: string;
  name: string;
  level: number;
  parentId?: string;
  path: string[];
  metrics?: {
    contracts: number;
    amount: number;
    invoiceCount: number;
    invoiceAmount: number;
    completionRate: number;
  };
  children?: TreeOption[];
}

// Hierarchical data representing the screenshot's diagram precisely
export const TREE_DATA: TreeOption[] = [
  {
    id: 'HQ-001',
    name: '康奈总部',
    level: 1,
    path: ['康奈总部'],
    metrics: { contracts: 350, amount: 58200000.00, invoiceCount: 110, invoiceAmount: 1250000.00, completionRate: 72.5 },
    children: [
      {
        id: 'REG-001',
        name: '陕西区域✓',
        parentId: 'HQ-001',
        level: 2,
        path: ['康奈总部', '陕西区域✓'],
        metrics: { contracts: 85, amount: 15400000.00, invoiceCount: 25, invoiceAmount: 320000.00, completionRate: 68.4 },
        children: [
          {
            id: 'REG-001-XA',
            name: '西安区域',
            parentId: 'REG-001',
            level: 3,
            path: ['康奈总部', '陕西区域✓', '西安区域'],
            metrics: { contracts: 50, amount: 9800000.00, invoiceCount: 15, invoiceAmount: 180000.00, completionRate: 70.2 }
          },
          {
            id: 'REG-001-XY',
            name: '咸阳区域',
            parentId: 'REG-001',
            level: 3,
            path: ['康奈总部', '陕西区域✓', '咸阳区域'],
            metrics: { contracts: 35, amount: 5600000.00, invoiceCount: 10, invoiceAmount: 140000.00, completionRate: 65.8 }
          }
        ]
      },
      {
        id: 'REG-002',
        name: '川藏区域✓',
        parentId: 'HQ-001',
        level: 2,
        path: ['康奈总部', '川藏区域✓'],
        metrics: { contracts: 184, amount: 28200000.00, invoiceCount: 54, invoiceAmount: 653000.00, completionRate: 62.7 },
        children: [
          {
            id: 'REG-002-SC',
            name: '四川区域',
            parentId: 'REG-002',
            level: 3,
            path: ['康奈总部', '川藏区域✓', '四川区域'],
            metrics: { contracts: 162, amount: 24500000.00, invoiceCount: 46, invoiceAmount: 580000.00, completionRate: 64.2 },
            children: [
              {
                id: 'REG-002-SC-3',
                name: '(四川三区) 巴广德绵区域',
                parentId: 'REG-002-SC',
                level: 4,
                path: ['康奈总部', '川藏区域✓', '四川区域', '(四川三区) 巴广德绵区域'],
                metrics: { contracts: 42, amount: 6500000.00, invoiceCount: 12, invoiceAmount: 150000.00, completionRate: 63.8 }
              },
              {
                id: 'REG-002-SC-MY',
                name: '眉雅区域',
                parentId: 'REG-002-SC',
                level: 4,
                path: ['康奈总部', '川藏区域✓', '四川区域', '眉雅区域'],
                metrics: { contracts: 38, amount: 5200000.00, invoiceCount: 14, invoiceAmount: 180000.00, completionRate: 66.4 },
                children: [
                  {
                    id: 'REG-002-SC-MY-MS',
                    name: '眉山市',
                    parentId: 'REG-002-SC-MY',
                    level: 5,
                    path: ['康奈总部', '川藏区域✓', '四川区域', '眉雅区域', '眉山市'],
                    metrics: { contracts: 20, amount: 2800000.00, invoiceCount: 8, invoiceAmount: 100000.00, completionRate: 68.2 }
                  },
                  {
                    id: 'REG-002-SC-MY-YA',
                    name: '雅安市',
                    parentId: 'REG-002-SC-MY',
                    level: 5,
                    path: ['康奈总部', '川藏区域✓', '四川区域', '眉雅区域', '雅安市'],
                    metrics: { contracts: 18, amount: 2400000.00, invoiceCount: 6, invoiceAmount: 80000.00, completionRate: 64.5 }
                  }
                ]
              },
              {
                id: 'REG-002-SC-LP',
                name: '凉攀区域',
                parentId: 'REG-002-SC',
                level: 4,
                path: ['康奈总部', '川藏区域✓', '四川区域', '凉攀区域'],
                metrics: { contracts: 22, amount: 3700000.00, invoiceCount: 8, invoiceAmount: 73000.00, completionRate: 52.3 }
              },
              {
                id: 'REG-002-SC-1',
                name: '(四川一区) 宜泸自内资乐区域',
                parentId: 'REG-002-SC',
                level: 4,
                path: ['康奈总部', '川藏区域✓', '四川区域', '(四川一区) 宜泸自内资乐区域'],
                metrics: { contracts: 68, amount: 10200000.00, invoiceCount: 18, invoiceAmount: 220000.00, completionRate: 66.5 }
              },
              {
                id: 'REG-002-SC-2',
                name: '(四川二区) 遂南达广区域',
                parentId: 'REG-002-SC',
                level: 4,
                path: ['康奈总部', '川藏区域✓', '四川区域', '(四川二区) 遂南达广区域'],
                metrics: { contracts: 52, amount: 7800000.00, invoiceCount: 16, invoiceAmount: 210000.00, completionRate: 61.8 }
              },
              {
                id: 'REG-002-SC-GZCD',
                name: '甘孜州、成都区域',
                parentId: 'REG-002-SC',
                level: 4,
                path: ['康奈总部', '川藏区域✓', '四川区域', '甘孜州、成都区域'],
                metrics: { contracts: 30, amount: 4800000.00, invoiceCount: 10, invoiceAmount: 110000.00, completionRate: 60.5 }
              }
            ]
          },
          {
            id: 'REG-002-XZ',
            name: '西藏区域',
            parentId: 'REG-002',
            level: 3,
            path: ['康奈总部', '川藏区域✓', '西藏区域'],
            metrics: { contracts: 22, amount: 3700000.00, invoiceCount: 8, invoiceAmount: 73000.00, completionRate: 52.3 }
          }
        ]
      },
      {
        id: 'REG-003',
        name: '东北区域✓',
        parentId: 'HQ-001',
        level: 2,
        path: ['康奈总部', '东北区域✓'],
        metrics: { contracts: 45, amount: 6800000.00, invoiceCount: 14, invoiceAmount: 150000.00, completionRate: 58.6 }
      },
      {
        id: 'REG-004',
        name: '山西区域✓',
        parentId: 'HQ-001',
        level: 2,
        path: ['康奈总部', '山西区域✓'],
        metrics: { contracts: 38, amount: 5400000.00, invoiceCount: 11, invoiceAmount: 120000.00, completionRate: 61.2 }
      },
      {
        id: 'REG-005',
        name: '渝鄂区域✓',
        parentId: 'HQ-001',
        level: 2,
        path: ['康奈总部', '渝鄂区域✓'],
        metrics: { contracts: 52, amount: 8200000.00, invoiceCount: 18, invoiceAmount: 210000.00, completionRate: 63.4 }
      },
      {
        id: 'REG-006',
        name: '宁甘区域✓',
        parentId: 'HQ-001',
        level: 2,
        path: ['康奈总部', '宁甘区域✓'],
        metrics: { contracts: 26, amount: 3800000.00, invoiceCount: 7, invoiceAmount: 85000.00, completionRate: 54.8 }
      }
    ]
  }
];

export const findNodeById = (id: string, nodes: TreeOption[]): TreeOption | undefined => {
  for (const node of nodes) {
    if (node.id === id) return node;
    if (node.children) {
      const found = findNodeById(id, node.children);
      if (found) return found;
    }
  }
  return undefined;
};

export const getDescendantIds = (node: TreeOption): string[] => {
  let ids = [node.id];
  if (node.children) {
    node.children.forEach(child => {
      ids = ids.concat(getDescendantIds(child));
    });
  }
  return ids;
};

export const getDaysRemaining = (endDateStr: string) => {
  if (!endDateStr || endDateStr === '-') return Infinity;
  const end = new Date(endDateStr);
  const today = new Date('2026-06-25'); // Anchored to system's current date
  today.setHours(0, 0, 0, 0);
  end.setHours(0, 0, 0, 0);
  return Math.round((end.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
};

export const getCollectionPlans = (item: any) => {
  if (item.id === 'PRJ20260401' || item.id === 'PRJ20260401-mock') {
    return [
      { date: '2026-06-23', amount: 67100000, achieved: false },
      { date: '2025-12-31', amount: 100000000, achieved: true },
      { date: '2025-08-12', amount: 17900000, achieved: true }
    ];
  }
  if (item.id === 'PRJ20260312' || item.id === 'PRJ20260312-mock') {
    return [
      { date: '2026-11-11', amount: 15200000, achieved: false },
      { date: '2026-05-12', amount: 29800000, achieved: true }
    ];
  }
  if (item.id === 'PRJ20260210' || item.id === 'PRJ20260210-mock') {
    return [
      { date: '2026-04-09', amount: 110256281, achieved: true }
    ];
  }
  if (item.id === 'PRJ20260520' || item.id === 'PRJ20260520-mock') {
    return [
      { date: '2027-09-24', amount: 120500000, achieved: false }
    ];
  }
  
  const budget = item.budget || 0;
  const pending = item.pendingCollection !== undefined ? item.pendingCollection : budget;
  const received = Math.max(0, budget - pending);
  
  const plans = [];
  if (pending > 0) {
    plans.push({ date: item.endDate || '2026-12-31', amount: pending, achieved: false });
  }
  if (received > 0) {
    plans.push({ date: item.startDate || item.date || '2026-01-01', amount: received, achieved: true });
  }
  if (plans.length === 0) {
    plans.push({ date: item.endDate || '2026-12-31', amount: budget, achieved: true });
  }
  return plans;
};

// Define realistic mock datasets for each view context

// 1. 项目列表 (Project List)
const projectData = [
  { 
    id: 'PRJ20260401', 
    name: '华西能源智慧大脑平台技术支撑服务', 
    client: '成都公安高新区分局', 
    shortName: '成都高新公安',
    statUnit: '川客核心单元',
    statUnitId: 'REG-002-SC-GZCD',
    region: '四川省/成都', 
    budget: 185000000, 
    manager: '朱雀', 
    customerManager: '朱雀',
    status: '进行中', 
    projectType: '周期项目',
    outsourceAmount: 18500000,
    isTS: true,
    isMG: false,
    date: '2026-06-01', 
    startDate: '2026-06-01',
    endDate: '2026-01-03',
    contractCount: 2,
    pendingCollection: 67100000,
    pendingInvoice: 45000000,
    intro: '提供康奈Konne.cn platform二期高可用加固与安全审计边界服务。',
    archiveStatus: { archived: false }
  },
  { 
    id: 'PRJ20260312', 
    name: '太原数据智能中心配套监控软硬件采购', 
    client: '太原市大数据应用局', 
    shortName: '太原数据局',
    statUnit: '晋蒙区域单元',
    statUnitId: 'REG-004',
    region: '山西省/太原', 
    budget: 45000000, 
    manager: '青龙', 
    customerManager: '青龙',
    status: '进行中', 
    projectType: '单次项目',
    outsourceAmount: 0,
    isTS: false,
    isMG: true,
    date: '2026-05-12', 
    startDate: '2026-05-12',
    endDate: '2026-11-11',
    contractCount: 1,
    pendingCollection: 15200000,
    pendingInvoice: 10000000,
    intro: '太原分部智慧城市管理系统及机房网络审计模块配套建设。',
    archiveStatus: { archived: false }
  },
  { 
    id: 'PRJ20260210', 
    name: '邯郸数字城市网格化安防支撑项目', 
    client: '邯郸市互联网信息办公室', 
    shortName: '邯郸网信办',
    statUnit: '华北审计单元',
    statUnitId: 'REG-003',
    region: '河北省/邯郸', 
    budget: 110256281, 
    manager: '白虎', 
    customerManager: '白虎',
    status: '已交付', 
    projectType: '周期项目',
    outsourceAmount: 3500000,
    isTS: true,
    isMG: true,
    date: '2026-04-09', 
    startDate: '2026-04-09',
    endDate: '2027-04-08',
    contractCount: 1,
    pendingCollection: 0,
    pendingInvoice: 0,
    intro: '市局内网网络连通审计及安全合规标准软件配置服务。',
    archiveStatus: { archived: true, location: '华北B2-108' }
  },
  { 
    id: 'PRJ20260520', 
    name: '西安智慧制造安全管控开发订单', 
    client: '西安市科技创新委员会', 
    shortName: '西安科创委',
    statUnit: '研发审计单元',
    statUnitId: 'REG-001-XA',
    region: '陕西省/西安', 
    budget: 120500000, 
    manager: '玄武', 
    customerManager: '玄武',
    status: '筹备中', 
    projectType: '单次项目',
    outsourceAmount: 0,
    isTS: false,
    isMG: false,
    date: '2026-03-25', 
    startDate: '2026-03-25',
    endDate: '2027-09-24',
    contractCount: 1,
    pendingCollection: 120500000,
    pendingInvoice: 120500000,
    intro: '西安高新区研发团队配套安全防线系统工程开发实施。',
    archiveStatus: { archived: false }
  },
  { 
    id: 'PRJ20260115', 
    name: '朝阳科技园区大数据高层研判体系', 
    client: '咸阳市委宣传部网信办', 
    shortName: '咸阳网信办',
    statUnit: '关中网信单元',
    statUnitId: 'REG-001-XY',
    region: '陕西省/咸阳', 
    budget: 78200000, 
    manager: '白虎', 
    customerManager: '白虎',
    status: '已交付', 
    projectType: '周期项目',
    outsourceAmount: 12000000,
    isTS: false,
    isMG: false,
    date: '2026-04-10', 
    startDate: '2026-04-10',
    endDate: '2026-10-09',
    contractCount: 1,
    pendingCollection: 23400000,
    pendingInvoice: 15600000,
    intro: '舆情监督云审计端及多角色操作授权服务套件。',
    archiveStatus: { archived: true, location: '陕西A3-104' }
  },
  { 
    id: 'PRJ20260120', 
    name: '咸阳网络节点备份审计与扩容服务 (已作废)', 
    client: '咸阳市大数据中心', 
    shortName: '咸阳大数据',
    statUnit: '关中网信单元',
    statUnitId: 'REG-001-XY',
    region: '陕西省/咸阳', 
    budget: 35000000, 
    manager: '白虎', 
    customerManager: '白虎',
    status: '已作废', 
    projectType: '单次项目',
    outsourceAmount: 0,
    isTS: false,
    isMG: false,
    date: '2026-03-10', 
    startDate: '2026-03-10',
    endDate: '2026-09-09',
    contractCount: 0,
    pendingCollection: 0,
    pendingInvoice: 0,
    intro: '本协议已失效，由技术团队取消项目进程。',
    archiveStatus: { archived: false }
  }
];

// 2. 合同列表 (Contract List)
const contractListData = [
  { id: 'CON20260515', name: '系统安全边界监测与运行用印框架协议', client: '成都公安高新区分局', region: '四川省/成都', value: 185000000, term: '24个月', status: '履行中', date: '2026-06-01', intro: '双方签署并在四川省成都市公安网印机注册的二级审计安全协议。' },
  { id: 'CON20260408', name: '太原市局舆情备份服务器代维代管合同', client: '太原市大数据应用局', region: '山西省/太原', value: 45000000, term: '6个月', status: '审核中', date: '2026-05-12', intro: '备份资源审计和维护用印台账。' },
  { id: 'CON20260330', name: '邯郸电子云端日志合规存储租用服务一期', client: '邯郸市互联网信息办公室', region: '河北省/邯郸', value: 110256281, term: '12个月', status: '已归档', date: '2026-04-09', intro: '主合同用章已完成归档，纸质版及扫描文件全要素入库。' },
  { id: 'CON20260502', name: '西安科技创新智能数据研发专用协议书', client: '西安市科技创新委员会', region: '陕西省/西安', value: 120500000, term: '18个月', status: '履行中', date: '2026-03-25', intro: '本协议受西北代表处监章，包含核心框架多维结算条款。' }
];

// 3. 项目采购 (Project Procurement)
const procurementData = [
  { id: 'PUR20260601', name: '边缘多活审计服务器板卡及线缆组件', client: '浪潮电子信息产业股份有限公司', region: '四川省/成都', cost: 45000000, agent: '郭晓燕', status: '审批通过', date: '2026-06-05', intro: '配套成都公安高新分局智慧项目之安全主芯片专用存储板。' },
  { id: 'PUR20260515', name: '高通量千兆光电混合交换机采购', client: '华为数字能源控股有限公司', region: '河北省/邯郸', cost: 23800000, agent: '朱雀', status: '审核中', date: '2026-05-20', intro: '邯郸网格化安防项目现场专用骨干级路由及万兆混合网卡。' },
  { id: 'PUR20260420', name: '第三方安全资质等级评定及合规认证包', client: '中国信通院安全测试评定中心', region: '山西省/太原', cost: 8500000, agent: '青龙', status: '已完成', date: '2026-04-25', intro: '太原市大数据应用局项目配套要求的权威合规证书代理。' }
];

// 4. 发票管理 (Invoice Management)
const invoiceData = [
  { id: 'INV98234850', type: '增值税专用发票', client: '成都公安高新区分局', region: '四川省/成都', amount: 185000000, rate: '6%', status: '已开具', date: '2026-06-10', intro: '包含云管理端加固及核心数据库连通审计共4份专票。' },
  { id: 'INV98234851', type: '普通增值税电子发票', client: '太原市大数据应用局', region: '山西省/太原', amount: 45000000, rate: '13%', status: '开具中', date: '2026-06-14', intro: '首期采购服务器设备类产品配套税发票。' },
  { id: 'INV98234852', type: '增值税专用发票', client: '邯郸市互联网信息办公室', region: '河北省/邯郸', amount: 110256281, rate: '6%', status: '已开具', date: '2026-04-20', intro: '主合同款二次付款部分开票。' }
];

// 5. 客户名录 (Customer Directory)
const customerDirData = [
  { 
    id: 'CUST001', 
    name: '邯郸市互联网信息办公室', 
    shortName: '邯郸网信办',
    statUnit: '华北审计单元',
    level: '一类客户', 
    contact: '白虎', 
    status: '正常履约', 
    region: '河北省/邯郸市/丛台区', 
    phone: '0310-8592394', 
    orgLevel: '市级机关',
    intro: '华东片区骨头级高价值客户，持续扩充康奈网络云存储及日志审计模块。' 
  },
  { 
    id: 'CUST002', 
    name: '太原市大数据应用局', 
    shortName: '太原数据局',
    statUnit: '晋蒙区域单元',
    level: '二类客户', 
    contact: '青龙', 
    status: '正常履约', 
    region: '山西省/太原市/迎泽区', 
    phone: '0351-7892305', 
    orgLevel: '市级机关',
    intro: '太原政府网络核心枢纽单位，重点沟通下一期智慧研判大屏采购意向。' 
  },
  { 
    id: 'CUST003', 
    name: '成都公安高新区分局', 
    shortName: '成都高新公安',
    statUnit: '川客核心单元',
    level: '一类客户', 
    contact: '朱雀', 
    status: '正常履约', 
    region: '四川省/成都市/高新区', 
    phone: '028-6623049', 
    orgLevel: '区县级局',
    intro: '战略级公安政法客户，专人驻点运维保障。' 
  },
  { 
    id: 'CUST004', 
    name: '西安市科技创新委员会', 
    shortName: '西安科创委',
    statUnit: '研发审计单元',
    level: '二类客户', 
    contact: '玄武', 
    status: '试用测试', 
    region: '陕西省/西安市/雁塔区', 
    phone: '029-8762391', 
    orgLevel: '市级机关',
    intro: '西安科研骨干机构，目前正就实验室安全防线产品进行网络连通测试。' 
  },
  { 
    id: 'CUST005', 
    name: '咸阳市委宣传部网信办', 
    shortName: '咸阳网信办',
    statUnit: '关中网信单元',
    level: '三类客户', 
    contact: '白虎', 
    status: '正常履约', 
    region: '陕西省/咸阳市/秦都区', 
    phone: '029-3382940', 
    orgLevel: '区县级局',
    intro: '已建成一期常年台账，由渭城工作组定期驻留。' 
  }
];

// 6. 拜访记录 (Visit Logs)
const visitLogData = [
  { id: 'VIS20260612', name: '西安市高新研发部安全合规演示', rep: '白虎', style: '现场会议', topic: '进行Konne.cn最新版本合规看板的多人现场演示并探讨预算。', region: '陕西省/西安', date: '2026-06-12', detail: '会后客户对日志搜索速度表现出极大兴趣，已记录跟进续约。' },
  { id: 'VIS20260610', name: '成都公安高新区分局常态运维会商', rep: '郭晓燕', style: '现场会议', topic: '就二期智慧加固方案的阶段性交付和后期验收文档细节商谈。', region: '四川省/成都', date: '2026-06-10', detail: '会商结果已通过内卷系统通报，对归类漏报节点进行规置。' },
  { id: 'VIS20260608', name: '太原局三季度大屏项目跟进连线', rep: '王建国', style: '视频连线', topic: '沟通太原大数据局大宗可视化升级意向与折扣让步。', region: '山西省/太原', date: '2026-06-08', detail: '客户表示本期需要配合财务部扣率审核，后期还需一次面谈。' }
];

// 7. 拜访分析 (Visit Analysis)
const visitAnalysisData = [
  { id: 'ANL001', name: '白虎 (华北区域总监)', dept: '华北销售部', visits: 45, rate: '102%', deals: '12个', region: '河北省/邯郸', target: '44次', intro: '华北片区覆盖极其牢固，邯郸及咸阳客户满意度均超过95%。' },
  { id: 'ANL002', name: '青龙 (西北代表人)', dept: '西北销售部', visits: 38, rate: '95%', deals: '8个', region: '山西省/太原', target: '40次', intro: '太原方向因公共预算延迟等客观原因导致部分任务指标转结到Q3。' },
  { id: 'ANL003', name: '朱雀 (西南销售部副总)', dept: '西南销售部', visits: 62, rate: '115%', deals: '18个', region: '四川省/成都', target: '54次', intro: '本期达成标兵！成功跟进签好成都公安高新分局的大单，成单转化率极高。' }
];

// 8. 报价管理 (Quotation Management)
const quotationData = [
  { id: 'QUO20260409', name: '邯郸至互联网日志云盘配套功能清单', client: '邯郸市互联网信息办公室', region: '河北省/邯郸', value: 110256281, quoter: '白虎', status: '已发送', date: '2026-04-09', intro: '执行基准系数 0.85 报价，共生成8份报价单据归档。' },
  { id: 'QUO20260512', name: '太原数据备份专用舆情预警系统配置表', client: '太原市大数据应用局', region: '山西省/太原', value: 45000000, quoter: '青龙', status: '审批中', date: '2026-05-12', intro: '本报价执行优惠折旧，安全等级系数核定中。' },
  { id: 'QUO20260601', name: '成都政法高新专网多活安全管理报价单', client: '成都公安高新区分局', region: '四川省/成都', value: 185000000, quoter: '朱雀', status: '已生效', date: '2026-06-01', intro: '已完全挂连至销售合署大单台账，由审计部认证完成。' }
];

interface BusinessModulesProps {
  currentMenu: MenuItem;
  setCurrentMenu?: (menu: MenuItem) => void;
  initialOverdueFilter?: boolean;
}

const getSelectedRegionAndSales = (node: TreeOption | null) => {
  if (!node) {
    return { label: '四川区域', sales: '郭晓燕' };
  }
  const pathStr = node.path ? node.path.join('/') : node.name;
  
  if (pathStr.includes('西藏') || node.name.includes('西藏')) {
    return { label: '西藏区域', sales: '强巴赤列' };
  } else if (pathStr.includes('四川') || node.name.includes('四川')) {
    return { label: '四川区域', sales: '郭晓燕' };
  } else if (pathStr.includes('川藏') || node.name.includes('川藏')) {
    return { label: '川藏区域', sales: '郭晓燕' };
  } else if (pathStr.includes('陕西') || node.name.includes('陕西')) {
    return { label: '陕西区域', sales: '张文君' };
  } else if (pathStr.includes('东北') || node.name.includes('东北')) {
    return { label: '东北区域', sales: '李建国' };
  } else if (pathStr.includes('山西') || node.name.includes('山西')) {
    return { label: '山西区域', sales: '赵伟' };
  } else if (pathStr.includes('渝鄂') || node.name.includes('渝鄂')) {
    return { label: '渝鄂区域', sales: '陈静' };
  } else if (pathStr.includes('宁甘') || node.name.includes('宁甘')) {
    return { label: '宁甘区域', sales: '马浩' };
  } else if (pathStr.includes('康奈总部') || node.name.includes('康奈总部')) {
    return { label: '四川区域', sales: '郭晓燕' };
  }
  return { label: node.name, sales: '郭晓燕' };
};

const isDateInPreset = (dateStr: string | undefined, preset: string): boolean => {
  if (!dateStr) return false;
  const itemDate = new Date(dateStr);
  itemDate.setHours(0, 0, 0, 0);

  // Set the today baseline date to June 29, 2026, as specified by current local time metadata
  const today = new Date('2026-06-29');
  today.setHours(0, 0, 0, 0);

  if (preset === 'today') {
    return itemDate.getTime() === today.getTime();
  }
  if (preset === 'yesterday') {
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);
    return itemDate.getTime() === yesterday.getTime();
  }
  if (preset === 'week') {
    // Week starting Monday through Sunday
    const day = today.getDay();
    const diff = today.getDate() - day + (day === 0 ? -6 : 1);
    const monday = new Date(today);
    monday.setDate(diff);
    monday.setHours(0, 0, 0, 0);

    const sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6);
    sunday.setHours(23, 59, 59, 999);

    return itemDate.getTime() >= monday.getTime() && itemDate.getTime() <= sunday.getTime();
  }
  if (preset === 'month') {
    return itemDate.getFullYear() === today.getFullYear() && itemDate.getMonth() === today.getMonth();
  }
  if (preset === 'lastMonth') {
    const lastMonth = new Date(today);
    lastMonth.setMonth(today.getMonth() - 1);
    return itemDate.getFullYear() === lastMonth.getFullYear() && itemDate.getMonth() === lastMonth.getMonth();
  }
  if (preset === 'year') {
    return itemDate.getFullYear() === today.getFullYear();
  }
  if (preset === 'lastYear') {
    return itemDate.getFullYear() === today.getFullYear() - 1;
  }
  return true;
};

export const BusinessModules: React.FC<BusinessModulesProps> = ({ currentMenu, setCurrentMenu, initialOverdueFilter }) => {
  // Common states for lists
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [regionFilter, setRegionFilter] = useState('');
  const [clientFilter, setClientFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortByDaysRemaining, setSortByDaysRemaining] = useState<'asc' | 'desc' | null>(null);

  // Dynamic projects list state to allow adding and viewing new entries natively
  const [projectsList, setProjectsList] = useState(projectData);
  const [showCreateCompletedModal, setShowCreateCompletedModal] = useState(false);

  // Dynamic state for contacts
  const [contactsMap, setContactsMap] = useState<Record<string, any[]>>({
    'PRJ20260401': [
      { name: '王科长', role: '信息化科 科长', dept: '西安市委网信办信息化处', phone: '138-0928-8888', hobby: '钓鱼、羽毛球、历史书籍', contactType: '决策人', wechatLinked: true, wechatName: '阳光使者', status: '在岗', stance: '支持我方', remark: '信息化科主要负责人，关系稳固。', history: ['2026-06-30 08:00 创建联系人并初始化'] },
      { name: '张工', role: '网络安全架构师', dept: '西安市委网信办安运中心', phone: '139-0911-2345', hobby: '数码折腾、看科幻小说、硬核硬件', contactType: '线人', wechatLinked: false, wechatName: '', status: '调离', stance: '不明确', remark: '', history: ['2026-06-30 08:00 创建联系人并初始化'] },
      { name: '李主任', role: '综合业务办公室 主任', dept: '西安市委网信办总办', phone: '135-7182-9900', hobby: '茶道、书法、古典音乐', contactType: '', wechatLinked: true, wechatName: '终南山人', status: '删除', stance: '支持竞品', remark: '', history: ['2026-06-30 08:00 创建联系人并初始化'] }
    ],
    'PRJ20260312': [
      { name: '刘局长', role: '副局长 / 主管领导', dept: '太原市大数据应用发展局', phone: '133-3501-1111', hobby: '历史研究、中式围棋、太极拳', contactType: '决策人', wechatLinked: true, wechatName: '上善若水', status: '在岗', stance: '支持我方', remark: '', history: ['2026-06-30 08:00 创建联系人并初始化'] },
      { name: '陈科长', role: '数据资源科 科长', dept: '太原市大数据应用发展局', phone: '136-1234-5678', hobby: '游泳、羽毛球、科幻电影', contactType: '线人', wechatLinked: false, wechatName: '', status: '在岗', stance: '不明确', remark: '', history: ['2026-06-30 08:00 创建联系人并初始化'] }
    ],
    'default': [
      { name: '高主任', role: '网信办主任', dept: '互联网信息办公室综合科', phone: '138-1111-2222', hobby: '喝茶、看书、打乒乓球', contactType: '决策人', wechatLinked: true, wechatName: '高山流水', status: '在岗', stance: '支持我方', remark: '', history: ['2026-06-30 08:00 创建联系人并初始化'] },
      { name: '赵主管', role: '安全合规负责人', dept: '互联网信息办公室安全处', phone: '139-3333-4444', hobby: '网络安全CTF、攀岩、跑马拉松', contactType: '', wechatLinked: false, wechatName: '', status: '在岗', stance: '不明确', remark: '', history: ['2026-06-30 08:00 创建联系人并初始化'] }
    ]
  });

  const [activeHistoryContact, setActiveHistoryContact] = useState<{ name: string; logs: string[] } | null>(null);
  const [editingContact, setEditingContact] = useState<{ projectId: string; contact: any } | null>(null);

  // Contact editing form states
  const [editingName, setEditingName] = useState('');
  const [editingRole, setEditingRole] = useState('');
  const [editingDept, setEditingDept] = useState('');
  const [editingPhone, setEditingPhone] = useState('');
  const [editingHobby, setEditingHobby] = useState('');
  const [editingStatus, setEditingStatus] = useState('在岗');
  const [editingStance, setEditingStance] = useState('不明确');
  const [editingRemark, setEditingRemark] = useState('');
  const [editingWechatLinked, setEditingWechatLinked] = useState(false);
  const [editingWechatName, setEditingWechatName] = useState('');
  const [editingContactType, setEditingContactType] = useState<string>('');

  const startEditingContact = (projectId: string, contact: any) => {
    setEditingContact({ projectId, contact });
    setEditingName(contact.name || '');
    setEditingRole(contact.role || '');
    setEditingDept(contact.dept || '');
    setEditingPhone(contact.phone || '');
    setEditingHobby(contact.hobby || '');
    setEditingStatus(contact.status || '在岗');
    setEditingStance(contact.stance || '不明确');
    setEditingRemark(contact.remark || '');
    setEditingWechatLinked(!!contact.wechatLinked);
    setEditingWechatName(contact.wechatName || '');
    setEditingContactType(contact.contactType || '');
  };

  const resetEditingForm = () => {
    if (!editingContact) return;
    const { contact } = editingContact;
    setEditingName(contact.name || '');
    setEditingRole(contact.role || '');
    setEditingDept(contact.dept || '');
    setEditingPhone(contact.phone || '');
    setEditingHobby(contact.hobby || '');
    setEditingStatus(contact.status || '在岗');
    setEditingStance(contact.stance || '不明确');
    setEditingRemark(contact.remark || '');
    setEditingWechatLinked(!!contact.wechatLinked);
    setEditingWechatName(contact.wechatName || '');
    setEditingContactType(contact.contactType || '');
  };

  const [isAddingContact, setIsAddingContact] = useState<{ projectId: string } | null>(null);

  const startAddingContact = (projectId: string) => {
    setIsAddingContact({ projectId });
    setEditingName('');
    setEditingRole('');
    setEditingDept('');
    setEditingPhone('');
    setEditingHobby('');
    setEditingStatus('在岗');
    setEditingStance('不明确');
    setEditingRemark('');
    setEditingWechatLinked(false);
    setEditingWechatName('');
    setEditingContactType('');
  };

  const saveNewContact = () => {
    if (!isAddingContact) return;
    const { projectId } = isAddingContact;

    const newContact = {
      name: editingName || '新联系人',
      role: editingRole || '联系人',
      dept: editingDept || '',
      phone: editingPhone || '',
      hobby: editingHobby || '',
      status: editingStatus || '在岗',
      stance: editingStance || '不明确',
      remark: editingRemark || '',
      wechatLinked: editingWechatLinked,
      wechatName: editingWechatName || '',
      contactType: editingContactType,
      history: [
        JSON.stringify({
          time: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
          editor: '张华',
          before: {
            name: '(新联系人)',
            role: editingRole || '联系人',
            dept: editingDept || '',
            phone: editingPhone || '',
            hobby: editingHobby || '',
            status: editingStatus || '在岗',
            stance: editingStance || '不明确',
            remark: editingRemark || '',
            wechatLinked: editingWechatLinked,
            wechatName: editingWechatName || '',
            contactType: editingContactType
          }
        })
      ]
    };

    setContactsMap(prev => {
      const list = prev[projectId] ? prev[projectId] : [...(prev['default'] || [])];
      return {
        ...prev,
        [projectId]: [...list, newContact]
      };
    });

    setIsAddingContact(null);
  };

  const saveContactEdits = () => {
    if (!editingContact) return;
    const { projectId, contact: originalContact } = editingContact;

    const updatedFields = {
      name: editingName,
      role: editingRole,
      dept: editingDept,
      phone: editingPhone,
      hobby: editingHobby,
      status: editingStatus,
      stance: editingStance,
      remark: editingRemark,
      wechatLinked: editingWechatLinked,
      wechatName: editingWechatName,
      contactType: editingContactType
    };

    setContactsMap(prev => {
      const list = prev[projectId] ? prev[projectId] : [...(prev['default'] || [])];
      const newList = list.map(c => {
        if (c.name === originalContact.name) {
          const hasChanged = 
            c.name !== updatedFields.name ||
            c.role !== updatedFields.role ||
            c.dept !== updatedFields.dept ||
            c.phone !== updatedFields.phone ||
            c.hobby !== updatedFields.hobby ||
            c.status !== updatedFields.status ||
            c.stance !== updatedFields.stance ||
            c.remark !== updatedFields.remark ||
            c.wechatLinked !== updatedFields.wechatLinked ||
            c.wechatName !== updatedFields.wechatName ||
            c.contactType !== updatedFields.contactType;

          if (!hasChanged) return c;

          const now = new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-');
          const historyEntry = JSON.stringify({
            time: now,
            editor: '张华',
            before: {
              name: c.name || '',
              role: c.role || '',
              dept: c.dept || '',
              phone: c.phone || '',
              hobby: c.hobby || '',
              status: c.status || '在岗',
              stance: c.stance || '不明确',
              remark: c.remark || '',
              wechatLinked: !!c.wechatLinked,
              wechatName: c.wechatName || '',
              contactType: c.contactType || ''
            }
          });

          return {
            ...c,
            ...updatedFields,
            history: [...(c.history || []), historyEntry]
          };
        }
        return c;
      });
      return {
        ...prev,
        [projectId]: newList
      };
    });

    setEditingContact(null);
  };

  const updateContactField = (projectId: string, contactName: string, field: 'status' | 'stance' | 'remark', value: string) => {
    const projKey = contactsMap[projectId] ? projectId : 'default';
    setContactsMap(prev => {
      const list = prev[projKey] || [];
      const newList = list.map(c => {
        if (c.name === contactName) {
          const oldValue = c[field];
          if (oldValue === value) return c;
          const now = new Date().toISOString().replace('T', ' ').substring(0, 19);
          const log = `${now} 将[${field === 'remark' ? '备注' : field === 'status' ? '状态' : '态度'}]由 "${oldValue || '空'}" 变更为 "${value}"`;
          return {
            ...c,
            [field]: value,
            history: [...(c.history || []), log]
          };
        }
        return c;
      });
      return {
        ...prev,
        [projKey]: newList
      };
    });
  };

  // Form states for creating a new completed record
  const [newProjName, setNewProjName] = useState('');
  const [newProjID, setNewProjID] = useState('');
  const [newClient, setNewClient] = useState('');
  const [newBudget, setNewBudget] = useState('');
  const [newEndDate, setNewEndDate] = useState('');
  const [newRep, setNewRep] = useState('张华');
  const [newBank, setNewBank] = useState('中国工商银行成都高新支行');
  const [newAccount, setNewAccount] = useState('622202888888384920');
  const [newOurBank, setNewOurBank] = useState('招商银行股份有限公司成都高新支行');
  const [newOurAccount, setNewOurAccount] = useState('511909288888883391');
  const [newRemark, setNewRemark] = useState('');
  const [newMonth, setNewMonth] = useState('2026-06');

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
  }, [currentMenu]);

  // Format helper for custom Yuan rendering
  const formatCustomYuan = (num: number) => {
    return `¥${num.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}元`;
  };

  const getCityName = (regionStr: string) => {
    if (!regionStr) return '';
    const parts = regionStr.split('/');
    const cityPart = parts[1] || parts[0];
    if (!cityPart) return '';
    if (cityPart.endsWith('市')) {
      return cityPart;
    }
    return cityPart + '市';
  };

  const formatCurrencyWan = (value: number | undefined) => {
    if (value === undefined || value === null) return '-';
    const valWan = value / 10000;
    const formatted = valWan.toLocaleString('zh-CN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 6
    });
    return `¥${formatted}万元`;
  };

  const getFinancePersonName = (item: any) => {
    if (typeof item === 'object' && item !== null) {
      if (item.financialPerson) return item.financialPerson;
      const id = item.id;
      const mapping: { [key: string]: string } = {
        'PRJ20260401': '张三',
        'PRJ20260312': '孙丽娜',
        'PRJ20260210': '周小燕',
        'PRJ20260520': '吴静怡',
        'PRJ20260115': '郑美玲',
        'PRJ20260120': '林舒涵'
      };
      return mapping[id] || '张华';
    }
    const id = item;
    const mapping: { [key: string]: string } = {
      'PRJ20260401': '张三',
      'PRJ20260312': '孙丽娜',
      'PRJ20260210': '周小燕',
      'PRJ20260520': '吴静怡',
      'PRJ20260115': '郑美玲',
      'PRJ20260120': '林舒涵'
    };
    return mapping[id] || '张华';
  };

  // Calculations for procurement gauge
  const totalProcurementActual = useMemo(() => {
    return procurementData.reduce((sum, item) => sum + item.cost, 0);
  }, [procurementData]);
  
  const totalProcurementTarget = 120000000;
  const rawProgress = (totalProcurementActual / totalProcurementTarget) * 100;
  const procurementProgress = rawProgress * animProgress;

  // Set default page sizes dynamic per menu (e.g. CustDirectory defaults to 50 per page)
  React.useEffect(() => {
    if (currentMenu === MenuItem.CustDirectory) {
      setPageSize(50);
    } else if (currentMenu === MenuItem.ProjList || currentMenu === MenuItem.ProjPendingList || currentMenu === MenuItem.PaymentPendingList || currentMenu === MenuItem.PaymentCompletedList || currentMenu === MenuItem.InvoiceCompletedList) {
      setPageSize(20);
    } else {
      setPageSize(5);
    }
    setSortByDaysRemaining(null);
    setCurrentPage(1);
  }, [currentMenu]);

  // Sync initialOverdueFilter from parent props dynamically (e.g. when navigated from FinanceDashboard overdue button)
  React.useEffect(() => {
    if (initialOverdueFilter !== undefined) {
      setIsOverdueCollectionFilter(initialOverdueFilter);
      setSearchParams(prev => ({
        ...prev,
        isOverdueCollection: initialOverdueFilter
      }));
    }
  }, [initialOverdueFilter]);

  // Trigger search params
  const [fuzzySearchText, setFuzzySearchText] = useState('');
  const [statUnitOpen, setStatUnitOpen] = useState(false);
  const [selectedStatUnitNode, setSelectedStatUnitNode] = useState<TreeOption | null>(null);
  const [statUnitActivePath, setStatUnitActivePath] = useState<TreeOption[]>([]);
  const [expiryFilter, setExpiryFilter] = useState('all');
  const [hasPendingCollection, setHasPendingCollection] = useState(false);
  const [hasPendingInvoice, setHasPendingInvoice] = useState(false);
  const [isOverdueCollectionFilter, setIsOverdueCollectionFilter] = useState(false);
  const [monthFilter, setMonthFilter] = useState('all');
  const [monthPickerOpen, setMonthPickerOpen] = useState(false);
  const [pickerYear, setPickerYear] = useState(2026);
  const [signerFilter, setSignerFilter] = useState('');
  const [custManagerFilter, setCustManagerFilter] = useState('');
  const [notArchived, setNotArchived] = useState(false);
  const [projPendingStatusFilter, setProjPendingStatusFilter] = useState('waiting');
  const [projCustNameFilter, setProjCustNameFilter] = useState('');
  const [projTypeFilter, setProjTypeFilter] = useState('all');
  const [hasOutsourceFilter, setHasOutsourceFilter] = useState(false);
  const [isTSProjectFilter, setIsTSProjectFilter] = useState(false);
  const [isMGProjectFilter, setIsMGProjectFilter] = useState(false);

  const [searchParams, setSearchParams] = useState({
    region: '',
    client: '',
    status: 'all',
    fuzzySearchText: '',
    statUnitNodeId: '',
    expiryFilter: 'all',
    hasPendingCollection: false,
    hasPendingInvoice: false,
    isOverdueCollection: false,
    monthFilter: 'all',
    signer: '',
    custManager: '',
    notArchived: false,
    projPendingStatusFilter: 'waiting',
    projCustName: '',
    projType: 'all',
    hasOutsource: false,
    isTSProject: false,
    isMGProject: false
  });

  const handleSearch = () => {
    setSearchParams({
      region: regionFilter,
      client: clientFilter,
      status: statusFilter,
      fuzzySearchText: fuzzySearchText,
      statUnitNodeId: selectedStatUnitNode ? selectedStatUnitNode.id : '',
      expiryFilter: expiryFilter,
      hasPendingCollection: hasPendingCollection,
      hasPendingInvoice: hasPendingInvoice,
      isOverdueCollection: isOverdueCollectionFilter,
      monthFilter: monthFilter,
      signer: signerFilter,
      custManager: custManagerFilter,
      notArchived: notArchived,
      projPendingStatusFilter: projPendingStatusFilter,
      projCustName: projCustNameFilter,
      projType: projTypeFilter,
      hasOutsource: hasOutsourceFilter,
      isTSProject: isTSProjectFilter,
      isMGProject: isMGProjectFilter
    });
    setCurrentPage(1);
  };

  const handleReset = () => {
    setRegionFilter('');
    setClientFilter('');
    setStatusFilter('all');
    setFuzzySearchText('');
    setSelectedStatUnitNode(null);
    setStatUnitActivePath([]);
    setExpiryFilter('all');
    setHasPendingCollection(false);
    setHasPendingInvoice(false);
    setIsOverdueCollectionFilter(false);
    setMonthFilter('all');
    setMonthPickerOpen(false);
    setPickerYear(2026);
    setSignerFilter('');
    setCustManagerFilter('');
    setNotArchived(false);
    setProjPendingStatusFilter('waiting');
    setProjCustNameFilter('');
    setProjTypeFilter('all');
    setHasOutsourceFilter(false);
    setIsTSProjectFilter(false);
    setIsMGProjectFilter(false);
    setSearchParams({
      region: '',
      client: '',
      status: 'all',
      fuzzySearchText: '',
      statUnitNodeId: '',
      expiryFilter: 'all',
      hasPendingCollection: false,
      hasPendingInvoice: false,
      isOverdueCollection: false,
      monthFilter: 'all',
      signer: '',
      custManager: '',
      notArchived: false,
      projPendingStatusFilter: 'waiting',
      projCustName: '',
      projType: 'all',
      hasOutsource: false,
      isTSProject: false,
      isMGProject: false
    });
    setCurrentPage(1);
  };

  const handleNavigateToPayments = (projectItem: any) => {
    if (setCurrentMenu) {
      setFuzzySearchText(projectItem.id);
      setSearchParams({
        region: '',
        client: '',
        status: 'all',
        fuzzySearchText: projectItem.id,
        statUnitNodeId: '',
        expiryFilter: 'all',
        hasPendingCollection: false,
        hasPendingInvoice: false,
        isOverdueCollection: false,
        monthFilter: 'all',
        signer: '',
        custManager: '',
        notArchived: false,
        projPendingStatusFilter: 'waiting',
        projCustName: '',
        projType: 'all',
        hasOutsource: false,
        isTSProject: false,
        isMGProject: false
      });
      setRegionFilter('');
      setClientFilter('');
      setStatusFilter('all');
      setSelectedStatUnitNode(null);
      setStatUnitActivePath([]);
      setExpiryFilter('all');
      setHasPendingCollection(false);
      setHasPendingInvoice(false);
      setIsOverdueCollectionFilter(false);
      setMonthFilter('all');
      setMonthPickerOpen(false);
      setPickerYear(2026);
      setSignerFilter('');
      setCustManagerFilter('');
      setNotArchived(false);
      setProjPendingStatusFilter('waiting');
      setProjCustNameFilter('');
      setProjTypeFilter('all');
      setHasOutsourceFilter(false);
      setIsTSProjectFilter(false);
      setIsMGProjectFilter(false);
      
      setCurrentMenu(MenuItem.PaymentCompletedList);
    }
  };

  // Dynamic columns for cascading selector in ProjList filter
  const columnsData = useMemo(() => {
    const cols: TreeOption[][] = [];
    cols.push(TREE_DATA);
    for (let i = 0; i < statUnitActivePath.length; i++) {
      const node = statUnitActivePath[i];
      if (node && node.children && node.children.length > 0) {
        cols.push(node.children);
      } else {
        break;
      }
    }
    return cols;
  }, [statUnitActivePath]);

  // Unique months extracted from projectData
  const uniqueMonths = useMemo(() => {
    const months = projectData.map(item => item.date ? item.date.substring(0, 7) : '2026-06');
    return Array.from(new Set(months)).sort().reverse();
  }, []);

  // Clicked details modal state
  const [detailModalItem, setDetailModalItem] = useState<any | null>(null);
  const [activeMainTab, setActiveMainTab] = useState<string>('project_info'); // default 'project_info' for "项目情况"
  const [activeSubTab, setActiveSubTab] = useState<string>('project_overview'); // default 'project_overview' for "项目概况"
  const [showMsg101Modal, setShowMsg101Modal] = useState(false);

  // Determine which dataset to use based on currentMenu and filter dynamically
  const activeConfig = useMemo(() => {
    switch (currentMenu) {
      case MenuItem.ProjPendingList:
        return {
          title: '待签约项目',
          intro: '所有康奈侧已完成合同签约流程等待客户签约的项目',
          icon: <FilePenLine className="w-5 h-5 text-indigo-600" />,
          data: projectsList,
          headers: ['签约状态', '待签约项目名称', '客户简称', '项目时长类型', '项目金额', '外采金额', '开始、结束日期'],
          renderRow: (item: any) => {
            return (
              <>
                {/* 签约状态 */}
                <td className="px-3.5 py-3 text-xs">
                  {item.status === '已作废' ? (
                    <span className="inline-flex px-1.5 py-0.5 bg-red-50 text-red-600 rounded text-[10px] font-extrabold border border-red-200">
                      作废/删除
                    </span>
                  ) : (
                    <span className="inline-flex px-1.5 py-0.5 bg-emerald-50 text-emerald-600 rounded text-[10px] font-extrabold border border-emerald-200">
                      等待签约
                    </span>
                  )}
                </td>

                {/* 待签约项目名称 */}
                <td className="px-3.5 py-3 text-xs max-w-[220px]">
                  <div className="font-extrabold text-[#1e376b] leading-snug break-words">{item.name}</div>
                  <div className="text-slate-400 font-mono text-[10px] mt-1">{item.id}</div>
                  <div className="mt-1.5 flex items-center gap-1 flex-wrap text-slate-400 text-[10px] font-bold">
                    <span>签单人：</span>
                    <span className="inline-flex px-1.5 py-0.5 bg-blue-50 text-blue-600 rounded text-[9px] font-extrabold">
                      {item.manager}
                    </span>
                    {item.isTS && (
                      <span className="inline-flex px-1.5 py-0.5 bg-blue-600 text-white rounded text-[9px] font-extrabold ml-1">
                        TS项目
                      </span>
                    )}
                    {item.isMG && (
                      <span className="inline-flex px-1.5 py-0.5 bg-red-600 text-white rounded text-[9px] font-extrabold ml-1">
                        MG项目
                      </span>
                    )}
                  </div>
                </td>
                
                {/* 客户简称 */}
                <td className="px-3.5 py-3 text-xs">
                  <div className="font-semibold text-slate-800">{item.shortName || item.client}</div>
                  <div className="text-slate-400 text-[10px] mt-1">
                    <span className="font-medium">{getCityName(item.region) || item.statUnit}</span>
                  </div>
                </td>

                {/* 项目时长类型 */}
                <td className="px-3.5 py-3 text-xs">
                  {item.projectType === '周期项目' ? (
                    <span className="inline-flex px-2 py-0.5 bg-purple-50 text-purple-600 rounded-full text-[10px] font-bold border border-purple-100">
                      周期项目
                    </span>
                  ) : (
                    <span className="inline-flex px-2 py-0.5 bg-sky-50 text-sky-600 rounded-full text-[10px] font-bold border border-sky-100">
                      单次项目
                    </span>
                  )}
                </td>
                
                {/* 项目金额 */}
                <td className="px-3.5 py-3 text-xs font-mono font-bold text-slate-900 text-right">
                  {formatCurrencyWan(item.budget)}
                </td>

                {/* 外采金额 */}
                <td className="px-3.5 py-3 text-xs font-mono font-bold text-slate-900 text-right">
                  {formatCurrencyWan(item.outsourceAmount || 0)}
                </td>
                
                {/* 开始、结束日期 */}
                <td className="px-3.5 py-3 text-xs font-mono text-slate-500 leading-normal">
                  <div>{item.startDate || item.date}</div>
                  <div className="text-slate-400 text-[10px] mt-0.5 flex items-center gap-1 flex-wrap">
                    <span>{item.endDate || '-'}</span>
                  </div>
                </td>
              </>
            );
          }
        };

      case MenuItem.ProjList:
        return {
          title: '已签约项目',
          intro: '所有已签约的项目台账数据',
          icon: <Briefcase className="w-5 h-5 text-blue-600" />,
          data: projectsList,
          headers: ['项目名称', '客户简称', '项目金额', '开始、结束日期', '合同数', '归档状态', '待回款金额', '待开发票金额', '统计月份'],
          renderRow: (item: any) => {
            const getDaysRemainingText = (endDateStr: string) => {
              if (!endDateStr || endDateStr === '-') return null;
              const end = new Date(endDateStr);
              const today = new Date();
              today.setHours(0, 0, 0, 0);
              end.setHours(0, 0, 0, 0);
              
              const diffTime = end.getTime() - today.getTime();
              const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));
              
              return {
                days: diffDays,
                text: `(${diffDays})`,
                isOverdue: diffDays < 0
              };
            };

            const remainingInfo = getDaysRemainingText(item.endDate);

            return (
              <>
                {/* 第一列 项目名称 / 编号 / 签单人 */}
                <td className="px-3.5 py-3 text-xs max-w-[220px]">
                  <div className="font-extrabold text-[#1e376b] leading-snug break-words">{item.name}</div>
                  <div className="text-slate-400 font-mono text-[10px] mt-1">{item.id}</div>
                  <div className="mt-1.5 flex items-center gap-1 flex-wrap text-slate-400 text-[10px] font-bold">
                    <span>签单人：</span>
                    <span className="inline-flex px-1.5 py-0.5 bg-blue-50 text-blue-600 rounded text-[9px] font-extrabold">
                      {item.manager}
                    </span>
                    {item.isTS && (
                      <span className="inline-flex px-1.5 py-0.5 bg-blue-600 text-white rounded text-[9px] font-extrabold ml-1">
                        TS项目
                      </span>
                    )}
                    {item.isMG && (
                      <span className="inline-flex px-1.5 py-0.5 bg-red-600 text-white rounded text-[9px] font-extrabold ml-1">
                        MG项目
                      </span>
                    )}
                  </div>
                </td>
                
                 {/* 第二列 客户简称 (第一行 客户简称, 第二行 统计单元) */}
                <td className="px-3.5 py-3 text-xs">
                  <div className="font-semibold text-slate-800">{item.shortName || item.client}</div>
                  <div className="text-slate-400 text-[10px] mt-1">
                    <span className="font-medium">{getCityName(item.region) || item.statUnit}</span>
                  </div>
                </td>
                
                {/* 第三列 项目金额 */}
                <td className="px-3.5 py-3 text-xs font-mono font-bold text-slate-900 text-right">
                  {formatCurrencyWan(item.budget)}
                </td>
                
                {/* 第四列 开始、结束日期 */}
                <td className="px-3.5 py-3 text-xs font-mono text-slate-500 leading-normal">
                  <div>{item.startDate || item.date}</div>
                  <div className="text-slate-400 text-[10px] mt-0.5 flex items-center gap-1 flex-wrap">
                    <span>{item.endDate || '-'}</span>
                    {remainingInfo && (
                      <span className={remainingInfo.isOverdue ? 'text-red-500 font-extrabold' : 'text-slate-400'}>
                        {remainingInfo.text}
                      </span>
                    )}
                  </div>
                </td>
                
                {/* 第五列 合同数 */}
                <td className="px-3.5 py-3 text-xs text-center font-bold font-mono text-slate-700">
                  {item.contractCount !== undefined ? item.contractCount : 1}
                </td>

                {/* 第六列 归档状态 */}
                <td className="px-3.5 py-3 text-xs">
                  {item.archiveStatus?.archived ? (
                    <div className="flex flex-col gap-0.5">
                      <span className="inline-flex px-1.5 py-0.5 bg-emerald-50 text-emerald-700 rounded text-[9px] font-extrabold w-fit">
                        已归档
                      </span>
                      <span className="text-slate-400 text-[10px] font-medium leading-tight mt-0.5">
                        {item.archiveStatus.location}
                      </span>
                    </div>
                  ) : (
                    <span className="inline-flex px-1.5 py-0.5 bg-slate-100 text-slate-500 rounded text-[9px] font-bold">
                      未归档
                    </span>
                  )}
                </td>
                
                {/* 第七列 待回款金额 (右对齐) */}
                <td className="px-3.5 py-3 text-xs font-mono font-bold text-amber-600 text-right">
                  {formatCurrencyWan(item.pendingCollection)}
                </td>
                
                {/* 第八列 待开发票金额 (右对齐) */}
                <td className="px-3.5 py-3 text-xs font-mono font-bold text-blue-600 text-right">
                  {formatCurrencyWan(item.pendingInvoice)}
                </td>

                {/* 第九列 统计月份 */}
                <td className="px-3.5 py-3 text-xs font-mono font-bold text-slate-600">
                  {item.date ? item.date.substring(0, 7) : '2026-06'}
                </td>
              </>
            );
          }
        };

      case MenuItem.PaymentPendingList:
        return {
          title: '待回款项目',
          intro: '所有待回款项目的台账数据与回款跟踪',
          icon: <Coins className="w-5 h-5 text-amber-500" />,
          data: projectsList,
          headers: ['项目名称', '客户简称', '项目金额', '结束日期', '已回款比例', '待回款金额', '待开发票金额', '统计月份'],
          renderRow: (item: any) => {
            const getDaysRemainingText = (endDateStr: string) => {
              if (!endDateStr || endDateStr === '-') return null;
              const end = new Date(endDateStr);
              const today = new Date();
              today.setHours(0, 0, 0, 0);
              end.setHours(0, 0, 0, 0);
              
              const diffTime = end.getTime() - today.getTime();
              const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));
              
              return {
                days: diffDays,
                text: `(${diffDays})`,
                isOverdue: diffDays < 0
              };
            };

            const remainingInfo = getDaysRemainingText(item.endDate);
            const overdueDays = remainingInfo ? Math.abs(remainingInfo.days) : 0;

            return (
              <>
                {/* 第一列 项目名称 / 编号 / 签单人 */}
                <td className="px-3.5 py-3 text-xs max-w-[220px]">
                  <div className="font-extrabold text-[#1e376b] leading-snug break-words">{item.name}</div>
                  <div className="text-slate-400 font-mono text-[10px] mt-1">{item.id}</div>
                  <div className="mt-1.5 flex items-center gap-1 flex-wrap text-slate-400 text-[10px] font-bold">
                    <span>签单人：</span>
                    <span className="inline-flex px-1.5 py-0.5 bg-blue-50 text-blue-600 rounded text-[9px] font-extrabold">
                      {item.manager}
                    </span>
                    {item.isTS && (
                      <span className="inline-flex px-1.5 py-0.5 bg-blue-600 text-white rounded text-[9px] font-extrabold ml-1">
                        TS项目
                      </span>
                    )}
                    {item.isMG && (
                      <span className="inline-flex px-1.5 py-0.5 bg-red-600 text-white rounded text-[9px] font-extrabold ml-1">
                        MG项目
                      </span>
                    )}
                  </div>
                </td>
                
                {/* 第二列 客户简称 (第一行 客户简称, 第二行 统计单元) */}
                <td className="px-3.5 py-3 text-xs">
                  <div className="font-semibold text-slate-800">{item.shortName || item.client}</div>
                  <div className="text-slate-400 text-[10px] mt-1">
                    <span className="font-medium">{getCityName(item.region) || item.statUnit}</span>
                  </div>
                </td>
                
                {/* 第二列 项目金额 */}
                <td className="px-3.5 py-3 text-xs font-mono font-bold text-slate-900 text-right">
                  {formatCurrencyWan(item.budget)}
                </td>
                
                {/* 第三列 结束日期 */}
                <td className="px-3.5 py-3 text-xs font-mono text-slate-500 leading-normal">
                  <span>{item.endDate || '-'}</span>
                  {remainingInfo && (
                    <span className={`ml-1 text-[10px] font-bold ${remainingInfo.isOverdue ? 'text-red-500' : 'text-slate-400'}`}>
                      ({remainingInfo.days})
                    </span>
                  )}
                </td>
                
                {/* 第四列 已回款比例 */}
                <td className="px-3.5 py-3 text-xs text-center font-bold font-mono text-slate-700">
                  {(() => {
                    const budget = item.budget || 0;
                    const pending = item.pendingCollection || 0;
                    if (budget <= 0) return (
                      <div className="flex flex-col items-center gap-1">
                        <span>100.0%</span>
                        <div className="w-16 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-emerald-500 h-full" style={{ width: '100%' }}></div>
                        </div>
                      </div>
                    );
                    const ratio = Math.max(0, Math.min(100, ((budget - pending) / budget) * 100));
                    const barColor = ratio === 100 ? 'bg-emerald-500' : ratio > 50 ? 'bg-blue-500' : 'bg-amber-500';
                    return (
                      <div className="flex flex-col items-center gap-1">
                        <span>{ratio.toFixed(1)}%</span>
                        <div className="w-16 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                          <div className={`${barColor} h-full`} style={{ width: `${ratio}%` }}></div>
                        </div>
                      </div>
                    );
                  })()}
                </td>

                {/* 第五列 待回款金额 (右对齐) */}
                <td className="px-3.5 py-3 text-xs font-mono font-bold text-amber-600 text-right">
                  <div className="flex items-center justify-end gap-1.5">
                    {remainingInfo && remainingInfo.isOverdue && (
                      <span className="inline-flex px-1.5 py-0.5 bg-orange-500 text-white rounded text-[9px] font-bold shadow-sm whitespace-nowrap">
                        {overdueDays}天
                      </span>
                    )}
                    <span>{formatCurrencyWan(item.pendingCollection)}</span>
                  </div>
                </td>
                
                {/* 第六列 待开发票金额 (右对齐) */}
                <td className="px-3.5 py-3 text-xs font-mono font-bold text-blue-600 text-right">
                  {formatCurrencyWan(item.pendingInvoice)}
                </td>

                {/* 第七列 统计月份 */}
                <td className="px-3.5 py-3 text-xs font-mono font-bold text-slate-600">
                  {item.date ? item.date.substring(0, 7) : '2026-06'}
                </td>
              </>
            );
          }
        };

      case MenuItem.PaymentCompletedList:
        return {
          title: '已回款台账',
          intro: '所有已足额完成回款结算的项目历史台账',
          icon: <Coins className="w-5 h-5 text-emerald-600" />,
          data: projectsList,
          headers: ['项目名称', '客户简称', '回款金额', '回款日期', '已回款比例', '录入人', '统计月份'],
          renderRow: (item: any) => {
            return (
              <>
                {/* 第一列 项目名称 / 编号 / 签单人 */}
                <td className="px-3.5 py-3 text-xs max-w-[220px]">
                  <div className="font-extrabold text-[#1e376b] leading-snug break-words">{item.name}</div>
                  <div className="text-slate-400 font-mono text-[10px] mt-1">{item.id}</div>
                  <div className="mt-1.5 flex items-center gap-1 flex-wrap text-slate-400 text-[10px] font-bold">
                    <span>签单人：</span>
                    <span className="inline-flex px-1.5 py-0.5 bg-blue-50 text-blue-600 rounded text-[9px] font-extrabold">
                      {item.manager}
                    </span>
                    {item.isTS && (
                      <span className="inline-flex px-1.5 py-0.5 bg-blue-600 text-white rounded text-[9px] font-extrabold ml-1">
                        TS项目
                      </span>
                    )}
                    {item.isMG && (
                      <span className="inline-flex px-1.5 py-0.5 bg-red-600 text-white rounded text-[9px] font-extrabold ml-1">
                        MG项目
                      </span>
                    )}
                  </div>
                </td>
                
                {/* 第二列 客户简称 (第一行 客户简称, 第二行 统计单元) */}
                <td className="px-3.5 py-3 text-xs">
                  <div className="font-semibold text-slate-800">{item.shortName || item.client}</div>
                  <div className="text-slate-400 text-[10px] mt-1">
                    <span className="font-medium">{getCityName(item.region) || item.statUnit}</span>
                  </div>
                </td>
                
                {/* 第三列 回款金额 */}
                <td className="px-3.5 py-3 text-xs font-mono font-bold text-slate-900 text-right">
                  {formatCustomYuan(item.budget)}
                </td>
                
                {/* 第四列 回款日期 */}
                <td className="px-3.5 py-3 text-xs font-mono text-slate-500 leading-normal">
                  <span>{item.endDate || '-'}</span>
                </td>
                
                {/* 第五列 已回款比例 */}
                <td className="px-3.5 py-3 text-xs text-center font-bold font-mono text-slate-700">
                  {(() => {
                    const budget = item.budget || 0;
                    const pending = item.pendingCollection || 0;
                    if (budget <= 0) return (
                      <div className="flex flex-col items-center gap-1">
                        <span>100.0%</span>
                        <div className="w-16 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-emerald-500 h-full" style={{ width: '100%' }}></div>
                        </div>
                      </div>
                    );
                    const ratio = Math.max(0, Math.min(100, ((budget - pending) / budget) * 100));
                    const barColor = ratio === 100 ? 'bg-emerald-500' : ratio > 50 ? 'bg-blue-500' : 'bg-amber-500';
                    return (
                      <div className="flex flex-col items-center gap-1">
                        <span>{ratio.toFixed(1)}%</span>
                        <div className="w-16 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                          <div className={`${barColor} h-full`} style={{ width: `${ratio}%` }}></div>
                        </div>
                      </div>
                    );
                  })()}
                </td>

                {/* 第六列 录入人 */}
                <td className="px-3.5 py-3 text-xs text-slate-700 font-extrabold text-center">
                  {getFinancePersonName(item)}
                </td>

                {/* 第七列 统计月份 */}
                <td className="px-3.5 py-3 text-xs font-mono font-bold text-slate-600">
                  {item.date ? item.date.substring(0, 7) : '2026-06'}
                </td>
              </>
            );
          }
        };

      case MenuItem.InvoicePendingList:
        return {
          title: '待开发票',
          intro: '处于申请审批中或待主管税局开具的发票记录台账',
          icon: <Receipt className="w-5 h-5 text-amber-500" />,
          data: [],
          headers: [],
          renderRow: () => null,
          isBlank: true
        };

      case MenuItem.InvoiceCompletedList:
        return {
          title: '回款计划',
          intro: '各期回款计划、收款进度及到期回款提醒列表',
          icon: <Receipt className="w-5 h-5 text-emerald-600" />,
          data: projectsList,
          headers: ['项目名称', '客户简称', '项目金额', '开始、结束日期', '回款计划', '回款进度', '已回款总金额'],
          renderRow: (item: any) => {
            const diffDays = getDaysRemaining(item.endDate);
            const hasRemaining = item.endDate && item.endDate !== '-';
            const remainingInfo = hasRemaining && diffDays !== Infinity ? {
              days: diffDays,
              text: `(${diffDays})`,
              isOverdue: diffDays < 0
            } : null;

            return (
              <>
                {/* 第一列 项目名称 / 编号 / 签单人 */}
                <td className="px-3.5 py-3 text-xs max-w-[220px]">
                  <div className="font-extrabold text-[#1e376b] leading-snug break-words">{item.name}</div>
                  <div className="text-slate-400 font-mono text-[10px] mt-1">{item.id}</div>
                  <div className="mt-1.5 flex items-center gap-1 flex-wrap text-slate-400 text-[10px] font-bold">
                    <span>签单人：</span>
                    <span className="inline-flex px-1.5 py-0.5 bg-blue-50 text-blue-600 rounded text-[9px] font-extrabold">
                      {item.manager}
                    </span>
                    {item.isTS && (
                      <span className="inline-flex px-1.5 py-0.5 bg-blue-600 text-white rounded text-[9px] font-extrabold ml-1">
                        TS项目
                      </span>
                    )}
                    {item.isMG && (
                      <span className="inline-flex px-1.5 py-0.5 bg-red-600 text-white rounded text-[9px] font-extrabold ml-1">
                        MG项目
                      </span>
                    )}
                  </div>
                </td>
                
                {/* 第二列 客户简称 (第一行 客户简称, 第二行 统计单元) */}
                <td className="px-3.5 py-3 text-xs">
                  <div className="font-semibold text-slate-800">{item.shortName || item.client}</div>
                  <div className="text-slate-400 text-[10px] mt-1">
                    <span className="font-medium">{getCityName(item.region) || item.statUnit}</span>
                  </div>
                </td>
                
                {/* 第三列 项目金额 */}
                <td className="px-3.5 py-3 text-xs font-mono font-bold text-slate-900 text-right">
                  {formatCustomYuan(item.budget)}
                </td>
                
                {/* 第四列 开始、结束日期 */}
                <td className="px-3.5 py-3 text-xs font-mono text-slate-500 leading-normal">
                  <div>{item.startDate || item.date}</div>
                  <div className="text-slate-400 text-[10px] mt-0.5 flex items-center gap-1 flex-wrap">
                    <span>{item.endDate || '-'}</span>
                    {remainingInfo && (
                      <span className={remainingInfo.isOverdue ? 'text-red-500 font-extrabold' : 'text-slate-400'}>
                        {remainingInfo.text}
                      </span>
                    )}
                  </div>
                </td>
                
                {/* 第五列 回款计划 (点击该区域可跳转至已回款台账，高亮显示当前项目的所有回款) */}
                <td 
                  onClick={() => handleNavigateToPayments(item)}
                  className="px-3.5 py-3 text-xs text-left cursor-pointer hover:bg-blue-50/50 transition-all duration-200 group relative select-none"
                  title="点击跳转到已回款台账，查看该项目的所有回款详情"
                >
                  <div className="flex flex-col gap-1.5 py-1">
                    {getCollectionPlans(item).map((plan: any, pIdx: number) => (
                      <div key={pIdx} className="flex items-center gap-2 text-slate-700 font-mono text-[11px] font-bold">
                        <span className="text-slate-400 group-hover:text-blue-500 transition-colors">{plan.date}</span>
                        <span className="text-slate-800 shrink-0 group-hover:text-blue-700 transition-colors">{formatCustomYuan(plan.amount)}</span>
                        <span className={`inline-flex px-1.5 py-0.5 rounded text-[10px] font-extrabold font-sans leading-none shrink-0 ${
                          plan.achieved 
                             ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                             : 'bg-rose-50 text-rose-700 border border-rose-200 animate-pulse'
                        }`}>
                          {plan.achieved ? '达成' : '未达成'}
                        </span>
                      </div>
                    ))}
                  </div>
                  {/* Tooltip navigation indicator */}
                  <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity text-[9px] text-blue-500 font-extrabold bg-blue-50 px-1.5 py-0.5 rounded shadow-xs select-none">
                    查看已回款台账 ↗
                  </div>
                </td>

                {/* 第六列 回款进度 */}
                <td className="px-3.5 py-3 text-xs text-right">
                  {(() => {
                    const budget = item.budget || 0;
                    const pending = item.pendingCollection || 0;
                    const received = Math.max(0, budget - pending);
                    const ratio = budget <= 0 ? 100 : Math.max(0, Math.min(100, (received / budget) * 100));
                    const barColor = ratio === 100 ? 'bg-emerald-500' : ratio > 50 ? 'bg-blue-500' : 'bg-amber-500';
                    return (
                      <div className="flex flex-col items-end gap-1">
                        <span className="font-mono text-[10px] text-slate-500">{ratio.toFixed(2)}%</span>
                        <div className="w-16 bg-slate-100 h-1.5 rounded-full overflow-hidden shrink-0">
                          <div className={`${barColor} h-full transition-all duration-300`} style={{ width: `${ratio}%` }}></div>
                        </div>
                      </div>
                    );
                  })()}
                </td>

                {/* 第七列 已回款总金额 */}
                <td className="px-3.5 py-3 text-xs text-right font-bold">
                  {(() => {
                    const budget = item.budget || 0;
                    const pending = item.pendingCollection || 0;
                    const received = Math.max(0, budget - pending);
                    return (
                      <span className="font-mono text-slate-900 font-extrabold">{formatCustomYuan(received)}</span>
                    );
                  })()}
                </td>
              </>
            );
          }
        };

      case MenuItem.ProjContractList:
        return {
          title: '合同列表',
          intro: '销售合同全景视图，支持多维检索并查看已用印存证及纸质版签署归档状态。',
          icon: <FileText className="w-5 h-5 text-indigo-600" />,
          data: contractListData,
          headers: ['合同编号', '执行区域', '合同标题', '购销客户', '合同总价', '服务期限', '履约状态', '签署日期'],
          renderRow: (item: any) => (
            <>
              <td className="px-6 py-4 text-xs font-mono font-bold text-slate-800">{item.id}</td>
              <td className="px-6 py-4 text-xs text-slate-500">{item.region}</td>
              <td className="px-6 py-4 text-xs font-extrabold text-[#1e376b]">{item.name}</td>
              <td className="px-6 py-4 text-xs text-slate-600 font-semibold">{item.client}</td>
              <td className="px-6 py-4 text-xs font-mono font-black text-indigo-700">
                ¥{(item.value / 10000).toLocaleString('zh-CN')}万
              </td>
              <td className="px-6 py-4 text-xs text-slate-500 font-mono">{item.term}</td>
              <td className="px-6 py-4 text-xs">
                <span className={`px-2.5 py-1 text-[10px] font-bold rounded-full ${
                  item.status === '已归档' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700 animate-pulse'
                }`}>
                  {item.status}
                </span>
              </td>
              <td className="px-6 py-4 text-xs text-slate-400 font-mono">{item.date}</td>
            </>
          )
        };

      case MenuItem.ProjProcurement:
        return {
          title: '项目采购',
          intro: '追踪项目专属配套服务器、安全设备板卡、计算节点的采购指标、供应商对接及入库状态。',
          icon: <ShoppingCart className="w-5 h-5 text-teal-600" />,
          data: procurementData,
          headers: ['采购流水号', '所属区域', '设备物料/服务名称', '承接供应商', '采购预算', '经办销售', '审批进度', '申请日期'],
          renderRow: (item: any) => (
            <>
              <td className="px-6 py-4 text-xs font-mono font-bold text-slate-800">{item.id}</td>
              <td className="px-6 py-4 text-xs text-slate-500">{item.region}</td>
              <td className="px-6 py-4 text-xs font-extrabold text-teal-800">{item.name}</td>
              <td className="px-6 py-4 text-xs text-slate-600">{item.client}</td>
              <td className="px-6 py-4 text-xs font-mono font-bold text-slate-900">
                ¥{(item.cost / 10000).toLocaleString('zh-CN')}万
              </td>
              <td className="px-6 py-4 text-xs text-slate-600 font-bold">{item.agent}</td>
              <td className="px-6 py-4 text-xs">
                <span className={`px-2 py-0.5 text-[10px] rounded font-bold ${
                  item.status === '已完成' || item.status === '审批通过' ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' : 'bg-blue-100 text-blue-800 border border-blue-200'
                }`}>
                  {item.status}
                </span>
              </td>
              <td className="px-6 py-4 text-xs text-slate-400 font-mono">{item.date}</td>
            </>
          )
        };

      case MenuItem.ProjInvoice:
        return {
          title: '发票管理',
          intro: '管理销方和购方的增值税电子发票、普通专票登记。控制税控账套到账回款与安全差额。',
          icon: <Receipt className="w-5 h-5 text-pink-600" />,
          data: invoiceData,
          headers: ['发票代码/号码', '区域归属', '客户付款单位', '发票大类', '开票总额', '适用税率', '开具状态', '开票日期'],
          renderRow: (item: any) => (
            <>
              <td className="px-6 py-4 text-xs font-mono font-bold text-slate-800">{item.id}</td>
              <td className="px-6 py-4 text-xs text-slate-500">{item.region}</td>
              <td className="px-6 py-4 text-xs font-semibold text-slate-700">{item.client}</td>
              <td className="px-6 py-4 text-xs text-slate-600 font-semibold">{item.type}</td>
              <td className="px-6 py-4 text-xs font-mono font-black text-pink-700">
                ¥{(item.amount / 10000).toLocaleString('zh-CN')}万
              </td>
              <td className="px-6 py-4 text-xs font-mono text-slate-500 font-bold">{item.rate}</td>
              <td className="px-6 py-4 text-xs">
                <span className={`px-2 py-0.5 text-[10px] rounded-lg font-bold ${
                  item.status === '已开具' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800 animate-pulse'
                }`}>
                  {item.status}
                </span>
              </td>
              <td className="px-6 py-4 text-xs text-slate-400 font-mono">{item.date}</td>
            </>
          )
        };

      case MenuItem.CustDirectory:
        return {
          title: '客户名录',
          intro: '管理华北、西北、西南三大区域政企高价值核心客户的全周期建档与联络名册。',
          icon: <Users className="w-5 h-5 text-cyan-600" />,
          data: customerDirData,
          headers: ['客户档案号', '物理辖区', '客户简称', '统计单元', '机构层级标签', '客户经理', '类别标签', '商务状态', '描述'],
          renderRow: (item: any) => (
            <>
              <td className="px-6 py-4 text-xs font-mono font-bold text-slate-800">{item.id}</td>
              <td className="px-6 py-4 text-xs text-slate-500">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-blue-400" />
                  {item.region}
                </span>
              </td>
              <td className="px-6 py-4 text-xs font-black text-[#1e376b]">{item.shortName}</td>
              <td className="px-6 py-4 text-xs text-slate-600 font-semibold">{item.statUnit}</td>
              <td className="px-6 py-4 text-xs">
                <span className="bg-indigo-50 text-indigo-700 border border-indigo-100 rounded px-2 py-0.5 text-[10px] font-bold">
                  {item.orgLevel}
                </span>
              </td>
              <td className="px-6 py-4 text-xs text-slate-600 font-bold">{item.contact}</td>
              <td className="px-6 py-4 text-xs">
                <span className={`px-2 py-0.5 text-[10px] font-semibold rounded ${
                  item.level === '一类客户' ? 'bg-blue-100 text-blue-800' : 'bg-slate-100 text-slate-800'
                }`}>
                  {item.level}
                </span>
              </td>
              <td className="px-6 py-4 text-xs">
                <span className={`px-2 py-0.5 text-[10px] font-bold rounded-sm ${
                  item.status === '正常履约' ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-100 text-blue-800 animate-pulse'
                }`}>
                  {item.status}
                </span>
              </td>
              <td className="px-6 py-4 text-xs text-slate-400 font-medium max-w-[180px] truncate">{item.intro}</td>
            </>
          )
        };

      case MenuItem.DutiesVisitLog:
        return {
          title: '拜访记录',
          intro: '业务外拓常态登记，记录业务拜访形式、现场技术大纲回馈与商谈进展纪要。',
          icon: <CalendarRange className="w-5 h-5 text-orange-600" />,
          data: visitLogData,
          headers: ['拜访流水', '目的城市', '拜访对象单位', '现场联络销售', '沟通大类', '核心商谈要点', '最后跟进细节', '登记时间'],
          renderRow: (item: any) => (
            <>
              <td className="px-6 py-4 text-xs font-mono font-bold text-slate-800">{item.id}</td>
              <td className="px-6 py-4 text-xs text-slate-500">{item.region}</td>
              <td className="px-6 py-4 text-xs font-extrabold text-slate-800">{item.name}</td>
              <td className="px-6 py-4 text-xs text-[#1e376b] font-bold">{item.rep}</td>
              <td className="px-6 py-4 text-xs">
                <span className="px-2 py-0.5 text-[10px] bg-orange-100 text-orange-800 rounded font-bold">
                  {item.style}
                </span>
              </td>
              <td className="px-6 py-4 text-xs text-slate-600 max-w-[220px] truncate font-medium">{item.topic}</td>
              <td className="px-6 py-4 text-xs text-slate-500 max-w-[150px] truncate">{item.detail}</td>
              <td className="px-6 py-4 text-xs text-slate-400 font-mono">{item.date}</td>
            </>
          )
        };

      case MenuItem.DutiesVisitAnalysis:
        return {
          title: '拜访分析',
          intro: '销售人员KPI出勤漏斗、实际跑量及到手大单转化效率。考核项目负责人年度履约。',
          icon: <BarChart3 className="w-5 h-5 text-amber-600" />,
          data: visitAnalysisData,
          headers: ['分析索引', '销售团队骨干', '部门机构', '实际外拓拜访', '季度总成单量', '到账达成率', '核心覆盖地理', '状态综述'],
          renderRow: (item: any) => (
            <>
              <td className="px-6 py-4 text-xs font-mono font-bold text-slate-800">{item.id}</td>
              <td className="px-6 py-4 text-xs font-bold text-slate-800">{item.name}</td>
              <td className="px-6 py-4 text-xs text-slate-500 font-medium">{item.dept}</td>
              <td className="px-6 py-4 text-xs font-mono font-bold text-amber-700">{item.visits}次</td>
              <td className="px-6 py-4 text-xs font-mono font-bold text-slate-800">{item.deals}</td>
              <td className="px-6 py-4 text-xs font-mono font-black text-emerald-600">{item.rate}</td>
              <td className="px-6 py-4 text-xs text-slate-500">{item.region}</td>
              <td className="px-6 py-4 text-xs text-slate-400 font-medium truncate max-w-[150px]">{item.intro}</td>
            </>
          )
        };

      default: // Default to QuotationManagement ('quotation_management')
        return {
          title: '报价管理',
          intro: '汇总业务上报的功能性或研发专属报价清单。核验各省份最终报价单金额及存证系数。',
          icon: <Calculator className="w-5 h-5 text-blue-600" />,
          data: quotationData,
          headers: ['报价批次号', '物理所属区域', '报价单据标题', '申办客户名称', '最终折后报价', '报备报价人', '核决进度', '创建日期'],
          renderRow: (item: any) => (
            <>
              <td className="px-6 py-4 text-xs font-mono font-bold text-slate-800">{item.id}</td>
              <td className="px-6 py-4 text-xs text-slate-500">{item.region}</td>
              <td className="px-6 py-4 text-xs font-extrabold text-[#1e376b]">{item.name}</td>
              <td className="px-6 py-4 text-xs text-slate-600 font-medium">{item.client}</td>
              <td className="px-6 py-4 text-xs font-mono font-bold text-slate-800">
                ¥{(item.value / 10000).toLocaleString('zh-CN')}万
              </td>
              <td className="px-6 py-4 text-xs text-slate-600 font-bold">{item.quoter}</td>
              <td className="px-6 py-4 text-xs">
                <span className={`px-2.5 py-1 text-[10px] font-bold rounded-full ${
                  item.status === '已生效' ? 'bg-emerald-50 text-emerald-700' : 'bg-blue-50 text-blue-700 animate-pulse'
                }`}>
                  {item.status}
                </span>
              </td>
              <td className="px-6 py-4 text-xs text-slate-400 font-mono">{item.date}</td>
            </>
          )
        };
    }
  }, [currentMenu]);

  // Handle data compilation & filtering
  const filteredRecords = useMemo(() => {
    const filtered = activeConfig.data.filter(item => {
      if (currentMenu === MenuItem.ProjList || currentMenu === MenuItem.ProjPendingList || currentMenu === MenuItem.PaymentPendingList || currentMenu === MenuItem.PaymentCompletedList || currentMenu === MenuItem.InvoiceCompletedList) {
        // 1. Fuzzy Search matching Project Name (item.name) or ID (item.id)
        let matchFuzzy = true;
        if (searchParams.fuzzySearchText.trim()) {
          const query = searchParams.fuzzySearchText.trim().toLowerCase();
          matchFuzzy = (item.name && item.name.toLowerCase().includes(query)) ||
                       (item.id && item.id.toLowerCase().includes(query));
        }

        // 2. Statistics Unit cascading selection
        let matchStatUnit = true;
        if (searchParams.statUnitNodeId) {
          const selectedNode = findNodeById(searchParams.statUnitNodeId, TREE_DATA);
          if (selectedNode) {
            const allowedIds = getDescendantIds(selectedNode);
            matchStatUnit = item.statUnitId ? allowedIds.includes(item.statUnitId) : false;
          }
        }

        // 3. Expiry status ("未到期", "60天内到期", "已到期")
        let matchExpiry = true;
        if (searchParams.expiryFilter !== 'all') {
          const days = getDaysRemaining(item.endDate);
          if (searchParams.expiryFilter === 'expired') {
            matchExpiry = days < 0;
          } else if (searchParams.expiryFilter === 'expiring_60') {
            matchExpiry = days >= 0 && days <= 60;
          } else if (searchParams.expiryFilter === 'not_expired') {
            matchExpiry = days > 60;
          }
        }

        // 4. Pending checks (hasPendingCollection, hasPendingInvoice)
        let matchPendingCollection = true;
        if (searchParams.hasPendingCollection) {
          matchPendingCollection = item.pendingCollection !== undefined && item.pendingCollection > 0;
        }

        let matchPendingInvoice = true;
        if (searchParams.hasPendingInvoice) {
          matchPendingInvoice = item.pendingInvoice !== undefined && item.pendingInvoice > 0;
        }

        let matchOverdueCollection = true;
        if (searchParams.isOverdueCollection) {
          const days = getDaysRemaining(item.endDate);
          matchOverdueCollection = item.pendingCollection !== undefined && item.pendingCollection > 0 && days < 0;
        }

        // 5. Statistical Month
        let matchMonth = true;
        if (searchParams.monthFilter !== 'all') {
          if (searchParams.monthFilter.startsWith('preset:')) {
            const presetName = searchParams.monthFilter.replace('preset:', '');
            matchMonth = isDateInPreset(item.date, presetName);
          } else {
            const monthStr = item.date ? item.date.substring(0, 7) : '2026-06';
            matchMonth = monthStr === searchParams.monthFilter;
          }
        }

        // 6. Signer (签单人)
        let matchSigner = true;
        if (searchParams.signer.trim()) {
          const query = searchParams.signer.trim().toLowerCase();
          matchSigner = item.manager ? item.manager.toLowerCase().includes(query) : false;
        }

        // 7. Customer Manager (客户经理) / 项目回款比例
        let matchCustManager = true;
        if (searchParams.custManager.trim()) {
          const query = searchParams.custManager.trim().toLowerCase();
          if (currentMenu === MenuItem.PaymentCompletedList || currentMenu === MenuItem.InvoiceCompletedList) {
            const budget = item.budget || 0;
            const pending = item.pendingCollection || 0;
            const ratio = budget <= 0 ? 100 : Math.max(0, Math.min(100, ((budget - pending) / budget) * 100));
            const ratioText = ratio.toFixed(1) + '%';
            const ratioNumText = ratio.toFixed(1);
            matchCustManager = ratioText.includes(query) || ratioNumText.includes(query);
          } else {
            matchCustManager = item.customerManager ? item.customerManager.toLowerCase().includes(query) : false;
          }
        }

        // 8. Not Archived (未归档)
        let matchNotArchived = true;
        if (searchParams.notArchived) {
          matchNotArchived = !item.archiveStatus?.archived;
        }

        // 9. Project Status for ProjPendingList or filtering active projects
        let matchPendingStatus = true;
        if (currentMenu === MenuItem.ProjPendingList) {
          if (searchParams.projPendingStatusFilter === 'waiting') {
            matchPendingStatus = item.status !== '已作废';
          } else if (searchParams.projPendingStatusFilter === 'canceled') {
            matchPendingStatus = item.status === '已作废';
          }
        } else {
          matchPendingStatus = item.status !== '已作废';
        }

        // 10. Customer Name (客户名称)
        let matchProjCustName = true;
        if (searchParams.projCustName && searchParams.projCustName.trim()) {
          const query = searchParams.projCustName.trim().toLowerCase();
          matchProjCustName = (item.client && item.client.toLowerCase().includes(query)) ||
                             (item.shortName && item.shortName.toLowerCase().includes(query));
        }

        // 11. Project Type (项目类型) / 有待开发票
        let matchProjType = true;
        if (searchParams.projType && searchParams.projType !== 'all') {
          if (currentMenu === MenuItem.PaymentPendingList || currentMenu === MenuItem.PaymentCompletedList || currentMenu === MenuItem.InvoiceCompletedList) {
            if (searchParams.projType === 'yes') {
              matchProjType = item.pendingInvoice !== undefined && item.pendingInvoice > 0;
            } else if (searchParams.projType === 'no') {
              matchProjType = item.pendingInvoice === undefined || item.pendingInvoice <= 0;
            }
          } else {
            matchProjType = item.projectType === searchParams.projType;
          }
        }

        // 12. Has Outsource (有外采)
        let matchHasOutsource = true;
        if (searchParams.hasOutsource) {
          matchHasOutsource = (item.outsourceAmount !== undefined && item.outsourceAmount > 0);
        }

        // 13. TS Project (TS项目)
        let matchIsTSProject = true;
        if (searchParams.isTSProject) {
          matchIsTSProject = !!item.isTS;
        }

        // 14. MG Project (MG项目)
        let matchIsMGProject = true;
        if (searchParams.isMGProject) {
          matchIsMGProject = !!item.isMG;
        }

        return matchFuzzy && matchStatUnit && matchExpiry && matchPendingCollection && matchOverdueCollection && matchPendingInvoice && matchMonth && matchSigner && matchCustManager && matchNotArchived && matchPendingStatus && matchProjCustName && matchProjType && matchHasOutsource && matchIsTSProject && matchIsMGProject;
      }

      // Default filters for other views
      let matchRegion = !searchParams.region || 
                          (item.region && item.region.toLowerCase().includes(searchParams.region.toLowerCase())) ||
                          (item.manager && item.manager.toLowerCase().includes(searchParams.region.toLowerCase()));
      let matchClient = !searchParams.client || 
                          (item.client && item.client.toLowerCase().includes(searchParams.client.toLowerCase())) ||
                          (item.name && item.name.toLowerCase().includes(searchParams.client.toLowerCase()));
      const matchStatus = searchParams.status === 'all' || 
                          (item.status && item.status.toLowerCase().includes(searchParams.status.toLowerCase())) ||
                          (item.level && item.level.toLowerCase().includes(searchParams.status.toLowerCase()));
      
      return matchRegion && matchClient && matchStatus;
    });

    if ((currentMenu === MenuItem.ProjList || currentMenu === MenuItem.ProjPendingList || currentMenu === MenuItem.PaymentPendingList || currentMenu === MenuItem.PaymentCompletedList || currentMenu === MenuItem.InvoiceCompletedList) && sortByDaysRemaining) {
      return [...filtered].sort((a, b) => {
        const daysA = getDaysRemaining(a.endDate);
        const daysB = getDaysRemaining(b.endDate);
        if (sortByDaysRemaining === 'asc') {
          return daysA - daysB;
        } else {
          return daysB - daysA;
        }
      });
    }

    return filtered;
  }, [activeConfig, searchParams, currentMenu, sortByDaysRemaining]);

  // Dynamic stats calculation for ProjList
  const projectStats = useMemo(() => {
    let totalBudget = 0;
    let totalCollection = 0;
    let totalInvoice = 0;
    let totalOutsource = 0;
    for (const item of filteredRecords) {
      totalBudget += item.budget || 0;
      totalCollection += item.pendingCollection || 0;
      totalInvoice += item.pendingInvoice || 0;
      totalOutsource += item.outsourceAmount || 0;
    }
    return {
      count: filteredRecords.length,
      totalBudget,
      totalCollection,
      totalInvoice,
      totalOutsource
    };
  }, [filteredRecords]);

  const paginatedRecords = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return filteredRecords.slice(startIndex, startIndex + pageSize);
  }, [filteredRecords, currentPage, pageSize]);

  const totalPages = Math.ceil(filteredRecords.length / pageSize) || 1;

  if (detailModalItem && currentMenu !== MenuItem.PaymentCompletedList) {
    const isCompletedFinanceTab = currentMenu === MenuItem.PaymentCompletedList || currentMenu === MenuItem.InvoiceCompletedList;
    
    // Dynamic metadata based on current client/project
    const metadata = (() => {
      if (detailModalItem.id === 'PRJ20260401') {
        return { statUnit: '川藏区域', manager: '郭晓燕', status: '正式合作' };
      } else if (detailModalItem.id === 'PRJ20260312') {
        return { statUnit: '晋蒙区域单元', manager: '青龙', status: '正式合作' };
      } else if (detailModalItem.id === 'PRJ20260210') {
        return { statUnit: '华北审计单元', manager: '白虎', status: '已交付' };
      }
      return { 
        statUnit: detailModalItem.statUnit || '川藏区域', 
        manager: detailModalItem.customerManager || detailModalItem.manager || '郭晓燕', 
        status: detailModalItem.status === '已交付' ? '已交付' : '正式合作' 
      };
    })();

    // Dynamic client profile details
    const clientInfo = (() => {
      if (detailModalItem.id === 'PRJ20260401') {
        return {
          fullName: '西安市委网络安全与信息化委员会办公室',
          shortName: '西安市网信办',
          uniqueId: 'XA93849500',
          socialCreditCode: '91610100MAB123456X',
        };
      } else if (detailModalItem.id === 'PRJ20260312') {
        return {
          fullName: '山西省太原市大数据应用发展局',
          shortName: '太原数据局',
          uniqueId: 'TY847479596',
          socialCreditCode: '91140100MAB654321A',
        };
      } else if (detailModalItem.id === 'PRJ20260210') {
        return {
          fullName: '河北省邯郸市互联网信息办公室',
          shortName: '邯郸网信办',
          uniqueId: 'HD847479597',
          socialCreditCode: '91130400MAB789101B',
        };
      } else if (detailModalItem.id === 'PRJ20260520') {
        return {
          fullName: '陕西省西安市科技创新委员会',
          shortName: '西安科创委',
          uniqueId: 'XA120500000',
          socialCreditCode: '91610100MAB987654C',
        };
      }
      // Default fallback
      const shortName = detailModalItem.shortName || detailModalItem.client || '暂无';
      const fullName = detailModalItem.client || detailModalItem.shortName || '暂无';
      const uniqueId = detailModalItem.id ? detailModalItem.id.replace('PRJ', 'KH') : 'KH20260401';
      return {
        fullName,
        shortName,
        uniqueId,
        socialCreditCode: '91510100MA6XXXXXXY'
      };
    })();

    return (
      <div className="w-full h-full flex flex-col overflow-y-auto bg-slate-50 select-text" id="business_modules_viewport">
        <div className="p-6 max-w-[1600px] w-full mx-auto flex flex-col gap-6 animate-in fade-in duration-350">
          
          {/* Redesigned Header Line with back button, composite client details, metadata blocks and edit action */}
          <div className="flex flex-col xl:flex-row items-start xl:items-center justify-between bg-white p-5 rounded-xl border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.01)] gap-6 select-none">
            {/* Left Section: Back button, designed icon, and Client name */}
            <div className="flex flex-wrap items-center gap-4 text-left">
              <button
                onClick={() => setDetailModalItem(null)}
                className="p-2.5 border border-slate-200 hover:bg-slate-50 hover:text-blue-600 text-slate-600 rounded-xl cursor-pointer transition-all flex items-center justify-center shadow-sm bg-white shrink-0"
                title="返回列表"
              >
                <ArrowLeft className="w-5 h-5 stroke-[2.5]" />
              </button>
              
              <span className="p-2.5 bg-blue-50 text-blue-600 border border-blue-100 rounded-xl shrink-0 shadow-[0_1px_2px_rgba(37,99,235,0.05)]">
                <Contact className="w-5 h-5" />
              </span>
              
              <div className="flex flex-col gap-1 text-left">
                <div className="flex items-center gap-1">
                  <span className="text-[11px] font-bold text-slate-400">客户全称：</span>
                  <span className="text-[11px] font-semibold text-slate-500">{clientInfo.fullName}</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-[11px] font-bold text-slate-400">客户简称：</span>
                  <h3 className="text-base font-extrabold text-slate-900 leading-none">
                    {clientInfo.shortName}
                  </h3>
                </div>
                <div className="text-[11px] text-slate-400 flex items-center gap-2 mt-0.5">
                  <span>客户唯一ID：<span className="font-mono font-bold text-slate-600">{clientInfo.uniqueId}</span></span>
                  <span className="text-slate-300">|</span>
                  <span>统一社会信用代码：<span className="font-mono font-bold text-slate-600">{clientInfo.socialCreditCode}</span></span>
                </div>
              </div>
            </div>

            {/* Middle Section: Added metadata blocks */}
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 px-0 xl:px-6 xl:border-l xl:border-slate-150 py-1 xl:ml-auto">
              <div className="text-left">
                <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">统计单元</span>
                <span className="text-xs md:text-sm font-black text-blue-600 block mt-0.5">{metadata.statUnit}</span>
              </div>
              
              <div className="text-left">
                <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">客户经理</span>
                <span className="text-xs md:text-sm font-extrabold text-slate-700 flex items-center gap-1.5 mt-0.5">
                  <span>{metadata.manager}</span>
                  {metadata.manager === '郭晓燕' && (
                    <span className="px-1.5 py-0.5 bg-emerald-500 text-white text-[10px] font-extrabold rounded leading-none">
                      共享给我
                    </span>
                  )}
                </span>
              </div>
              
              <div className="text-left">
                <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">客户状态</span>
                <span className="text-xs md:text-sm font-extrabold text-emerald-600 block mt-0.5">{metadata.status}</span>
              </div>
            </div>

            {/* Right Section: Client Edit button and Unique ID */}
            <div className="flex items-center gap-4 ml-auto xl:ml-0 shrink-0 w-full xl:w-auto justify-end">
              <button 
                onClick={() => {
                  console.log(`Edit client clicked for: ${detailModalItem.shortName || detailModalItem.client}`);
                }}
                className="flex items-center gap-1.5 px-3 py-2 border border-blue-200 text-blue-600 hover:bg-blue-50/50 rounded-lg text-xs font-bold transition-all shadow-sm cursor-pointer bg-white"
              >
                <FilePenLine className="w-3.5 h-3.5 text-blue-500" />
                <span>编辑</span>
              </button>
            </div>
          </div>

          {/* Core Detail Page Layout */}
          {isCompletedFinanceTab ? (
            /* Layout for completed payments/invoices */
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-slate-200 flex flex-col">
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/80">
                <div className="flex items-center gap-2">
                  <span className="p-1.5 bg-blue-50 text-blue-600 rounded-lg">
                    <Coins className="w-4 h-4" />
                  </span>
                  <div className="text-left">
                    <span className="text-[10px] font-bold text-blue-600 tracking-widest block uppercase">回款台账明细凭证</span>
                    <h3 className="text-sm font-bold text-slate-800">
                      回款ID: {detailModalItem.paymentId || (detailModalItem.id === 'PRJ20260401' ? '847479595' : detailModalItem.id === 'PRJ20260312' ? '847479596' : detailModalItem.id === 'PRJ20260210' ? '847479597' : '847479598')}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 flex flex-col gap-6 text-left text-xs">
                {/* Basic info box */}
                <div className="bg-blue-50/50 border border-blue-100/40 p-4 rounded-xl flex gap-3">
                  <Activity className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-blue-900 block">康奈网络平台（Konne.cn）系统说明</span>
                    <p className="text-slate-600 leading-relaxed mt-1 font-medium">{detailModalItem.intro || '销售人员已完成对应合同款项的到期催收，回款信息经验收人员核对无误，资金已清算入账。'}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                  <div className="flex flex-col gap-1 pb-3 border-b border-slate-100">
                    <span className="text-[10px] font-bold text-slate-400">项目名称</span>
                    <div className="text-[13px] font-extrabold text-slate-800 leading-snug">{detailModalItem.name}</div>
                  </div>

                  <div className="flex flex-col gap-1 pb-3 border-b border-slate-100">
                    <span className="text-[10px] font-bold text-slate-400">项目ID / 账目编码</span>
                    <span className="font-mono text-slate-800 font-bold text-sm">{detailModalItem.id}</span>
                  </div>

                  <div className="flex flex-col gap-1 pb-3 border-b border-slate-100">
                    <span className="text-[10px] font-bold text-slate-400">统计月份</span>
                    <span className="font-mono text-slate-800 font-bold text-sm">{detailModalItem.date ? detailModalItem.date.substring(0, 7) : '2026-06'}</span>
                  </div>

                  <div className="flex flex-col gap-1 pb-3 border-b border-slate-100">
                    <span className="text-[10px] font-bold text-slate-400">区域销售</span>
                    <span className="font-extrabold text-slate-800 text-sm">{getFinancePersonName(detailModalItem)}</span>
                  </div>

                  <div className="flex flex-col gap-1 pb-3 border-b border-slate-100">
                    <span className="text-[10px] font-bold text-slate-400">回款金额 / 实收</span>
                    <span className="font-mono text-sm font-black text-emerald-600">
                      ¥{((detailModalItem.budget || detailModalItem.value || 0) * (detailModalItem.receivedRatio ? detailModalItem.receivedRatio / 100 : 0.65)).toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}元
                    </span>
                  </div>

                  <div className="flex flex-col gap-1 pb-3 border-b border-slate-100">
                    <span className="text-[10px] font-bold text-slate-400">对应客户</span>
                    <span className="font-extrabold text-[#1e376b] text-sm truncate" title={detailModalItem.client}>{detailModalItem.shortName || detailModalItem.client}</span>
                  </div>

                  <div className="flex flex-col gap-1 pb-3 border-b border-slate-100">
                    <span className="text-[10px] font-bold text-slate-400">开户银行</span>
                    <span className="font-extrabold text-slate-800 text-sm">{detailModalItem.bankName || (detailModalItem.id === 'PRJ20260401' ? '中国工商银行成都高新支行' : detailModalItem.id === 'PRJ20260312' ? '中国建设银行太原迎泽支行' : '中国农业银行邯郸丛台支行')}</span>
                  </div>

                  <div className="flex flex-col gap-1 pb-3 border-b border-slate-100">
                    <span className="text-[10px] font-bold text-slate-400">付款银行账号</span>
                    <span className="font-mono font-semibold text-slate-800 text-sm">{detailModalItem.bankAccount || (detailModalItem.id === 'PRJ20260401' ? '622202888888384920' : detailModalItem.id === 'PRJ20260312' ? '621700888888918239' : '622848888888109283')}</span>
                  </div>

                  <div className="flex flex-col gap-1 pb-3 border-b border-slate-100">
                    <span className="text-[10px] font-bold text-slate-400">未回款额度</span>
                    <span className="font-mono text-rose-600 font-bold text-sm">
                      {(() => {
                        const pending = detailModalItem.pendingCollection || 0;
                        return `¥${pending.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}元`;
                      })()}
                    </span>
                  </div>

                  <div className="flex flex-col gap-1 pb-3 border-b border-slate-100">
                    <span className="text-[10px] font-bold text-slate-400">截止日期 / 履约点</span>
                    <span className="font-mono font-bold text-slate-800 text-sm bg-slate-50 px-2 py-1 rounded w-fit">{detailModalItem.endDate || '-'}</span>
                  </div>

                  <div className="flex flex-col gap-1 pb-3 border-b border-slate-100">
                    <span className="text-[10px] font-bold text-slate-400">我方回款银行</span>
                    <span className="font-extrabold text-slate-800 text-sm">{detailModalItem.ourBank || '招商银行股份有限公司成都高新支行'}</span>
                  </div>

                  <div className="flex flex-col gap-1 pb-3 border-b border-slate-100">
                    <span className="text-[10px] font-bold text-slate-400">我方回款账号</span>
                    <span className="font-mono font-semibold text-slate-700 text-sm">{detailModalItem.ourAccount || '511909288888883391'}</span>
                  </div>
                </div>

                {/* Remarks */}
                <div className="border-t border-slate-100 pt-4 flex flex-col gap-1">
                  <span className="text-[10px] font-bold text-slate-400">回款备注</span>
                  <p className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-slate-600 font-medium leading-relaxed font-sans text-xs">
                    {detailModalItem.bankRemark || detailModalItem.intro || '由财务人员手动提报入库的阶段性回款台账。'}
                  </p>
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-end px-6 py-4 bg-slate-50/50 border-t border-slate-100 gap-3">
                <button
                  onClick={() => setDetailModalItem(null)}
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-lg cursor-pointer transition-colors text-xs shadow-md"
                >
                  确认并返回台账列表
                </button>
              </div>
            </div>
          ) : (
            /* Multi-tab details page for other list items */
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-slate-200 flex flex-col">
              
              {/* Primary Tabs Navigation Bar */}
              <div className="bg-white border-b border-slate-100 px-6 flex items-center gap-1.5 overflow-x-auto scrollbar-none shrink-0 select-none">
                {[
                  { id: 'basic_info', label: '概况' },
                  { id: 'project_info', label: '项目' },
                  { id: 'contacts', label: '联系人' },
                  { id: 'visits', label: '拜访' },
                  { id: 'accounts', label: '账号' },
                  { id: 'wechat', label: '微信建联' },
                  { id: 'expenditure', label: '支出' },
                  { id: 'services', label: '服务' },
                  { id: 'system', label: '系统' },
                  { id: 'fast_do', label: 'FastDo' }
                ].map(tab => {
                  const isActive = activeMainTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => {
                        setActiveMainTab(tab.id);
                        if (tab.id === 'project_info') {
                          setActiveSubTab('project_overview');
                        }
                      }}
                      className={`px-5 py-4 text-xs font-extrabold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                        isActive 
                          ? 'border-blue-600 text-blue-600' 
                          : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-200'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Sub-tabs Navigation (Only active when "项目情况" is selected) */}
              {activeMainTab === 'project_info' && (
                <div className="bg-slate-50/50 border-b border-slate-100 px-6 py-3 flex items-center gap-2 overflow-x-auto scrollbar-none shrink-0 select-none">
                  {[
                    { id: 'project_overview', label: '项目概况' },
                    { id: 'project_contract', label: '合同' },
                    { id: 'project_invoice', label: '发票' },
                    { id: 'project_collection', label: '回款' },
                    { id: 'project_purchase', label: '采购' }
                  ].map(subTab => {
                    const isActive = activeSubTab === subTab.id;
                    return (
                      <button
                        key={subTab.id}
                        onClick={() => setActiveSubTab(subTab.id)}
                        className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                          isActive 
                            ? 'bg-blue-600 text-white shadow-sm' 
                            : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        {subTab.label}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Tab Content Box */}
              <div className="p-6 text-left text-xs">
                {activeMainTab === 'project_info' && activeSubTab === 'project_overview' && (
                  <div className="space-y-6">
                    <div className="bg-blue-50/50 border border-blue-100/40 p-4 rounded-xl flex gap-3">
                      <Activity className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-blue-900 block text-xs">项目描述与纪要</span>
                        <p className="text-slate-600 leading-relaxed mt-1 font-medium">{detailModalItem.intro || '提供康奈Konne.cn platform二期高可用加固与安全审计边界服务。'}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-8">
                      {/* Row 1: 项目ID & 项目名称 */}
                      <div className="flex items-center gap-3 py-3 border-b border-slate-100">
                        <span className="w-2.5 h-2.5 rounded-full bg-blue-500 shrink-0"></span>
                        <div className="flex-1">
                          <span className="text-slate-400 font-bold text-xs block mb-0.5">项目ID</span>
                          <span className="font-mono font-black text-slate-800 text-sm">{detailModalItem.id}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 py-3 border-b border-slate-100">
                        <span className="w-2.5 h-2.5 rounded-full bg-blue-500 shrink-0"></span>
                        <div className="flex-1">
                          <span className="text-slate-400 font-bold text-xs block mb-0.5">项目名称</span>
                          <span className="font-extrabold text-slate-900 text-sm">{detailModalItem.name}</span>
                        </div>
                      </div>

                      {/* Row 2: 项目金额 & 待回款总金额 */}
                      <div className="flex items-center gap-3 py-3 border-b border-slate-100">
                        <span className="w-2.5 h-2.5 rounded-full bg-blue-500 shrink-0"></span>
                        <div className="flex-1">
                          <span className="text-slate-400 font-bold text-xs block mb-0.5">项目金额</span>
                          <span className="font-mono font-black text-slate-900 text-sm">
                            ¥{(detailModalItem.budget || detailModalItem.value || 0).toLocaleString('zh-CN')}元
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 py-3 border-b border-slate-100">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-500 shrink-0"></span>
                        <div className="flex-1">
                          <span className="text-slate-400 font-bold text-xs block mb-0.5">待回款总金额</span>
                          <span className="font-mono font-black text-rose-600 text-sm">
                            ¥{(detailModalItem.pendingCollection || 0).toLocaleString('zh-CN')}元
                          </span>
                        </div>
                      </div>

                      {/* Row 3: 项目开始时间 & 项目结束时间 */}
                      <div className="flex items-center gap-3 py-3 border-b border-slate-100">
                        <span className="w-2.5 h-2.5 rounded-full bg-blue-500 shrink-0"></span>
                        <div className="flex-1">
                          <span className="text-slate-400 font-bold text-xs block mb-0.5">项目开始时间</span>
                          <span className="font-mono font-extrabold text-slate-800 text-sm">{detailModalItem.startDate || detailModalItem.date || '2026-06-01'}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 py-3 border-b border-slate-100">
                        <span className="w-2.5 h-2.5 rounded-full bg-blue-500 shrink-0"></span>
                        <div className="flex-1">
                          <span className="text-slate-400 font-bold text-xs block mb-0.5">项目结束时间</span>
                          <span className="font-mono font-extrabold text-slate-800 text-sm">{detailModalItem.endDate || '2027-01-03'}</span>
                        </div>
                      </div>

                      {/* Row 4: 有外采项目 & 签单人 */}
                      <div className="flex items-center gap-3 py-3 border-b border-slate-100">
                        <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 shrink-0"></span>
                        <div className="flex-1">
                          <span className="text-slate-400 font-bold text-xs block mb-0.5">有外采项目</span>
                          <span className="font-extrabold text-slate-800 text-sm">{(detailModalItem.isOutsource || detailModalItem.hasOutsource) ? '是 (有外采分包)' : '否'}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 py-3 border-b border-slate-100">
                        <span className="w-2.5 h-2.5 rounded-full bg-blue-500 shrink-0"></span>
                        <div className="flex-1">
                          <span className="text-slate-400 font-bold text-xs block mb-0.5">签单人</span>
                          <div className="mt-0.5">
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-blue-50 text-blue-700 font-extrabold text-xs border border-blue-200">
                              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse"></span>
                              {detailModalItem.manager || '朱雀'}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeMainTab === 'project_info' && activeSubTab === 'project_contract' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-slate-800 text-sm">合同管理台账</span>
                      <span className="text-xs font-bold text-blue-600">关联份数：{detailModalItem.contractCount || 1}份</span>
                    </div>
                    <div className="border border-slate-150 rounded-xl overflow-hidden bg-slate-50/50">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-100 text-slate-600 font-bold">
                            <th className="p-3">合同编号</th>
                            <th className="p-3">合同名称</th>
                            <th className="p-3 text-right">金额</th>
                            <th className="p-3 text-center">状态</th>
                            <th className="p-3">签署日期</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-150 bg-white">
                          <tr>
                            <td className="p-3 font-mono font-bold text-slate-700">HT20260401-01</td>
                            <td className="p-3 font-extrabold text-slate-800">{detailModalItem.shortName || '客户'}技术支撑一期开发合同</td>
                            <td className="p-3 text-right font-mono font-black text-slate-900">¥{((detailModalItem.budget || 100000) * 0.6).toLocaleString()}元</td>
                            <td className="p-3 text-center">
                              <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded text-[10px] font-bold">生效中</span>
                            </td>
                            <td className="p-3 font-mono text-slate-500">2026-06-05</td>
                          </tr>
                          {detailModalItem.contractCount > 1 && (
                            <tr>
                              <td className="p-3 font-mono font-bold text-slate-700">HT20260401-02</td>
                              <td className="p-3 font-extrabold text-slate-800">{detailModalItem.shortName || '客户'}追加运维边界测试备忘录</td>
                              <td className="p-3 text-right font-mono font-black text-slate-900">¥{((detailModalItem.budget || 100000) * 0.4).toLocaleString()}元</td>
                              <td className="p-3 text-center">
                                <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded text-[10px] font-bold">已归档</span>
                              </td>
                              <td className="p-3 font-mono text-slate-500">2026-06-12</td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {activeMainTab === 'project_info' && activeSubTab === 'project_invoice' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-slate-800 text-sm">发票申请及开具历史</span>
                      <span className="text-xs font-bold text-amber-600">待开金额：¥{(detailModalItem.pendingInvoice || 0).toLocaleString()}元</span>
                    </div>
                    <div className="border border-slate-150 rounded-xl overflow-hidden bg-slate-50/50">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-100 text-slate-600 font-bold">
                            <th className="p-3">发票代码</th>
                            <th className="p-3">发票类型</th>
                            <th className="p-3 text-right">开票金额</th>
                            <th className="p-3 text-center">状态</th>
                            <th className="p-3">开票时间</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-150 bg-white">
                          <tr>
                            <td className="p-3 font-mono font-bold text-slate-700">FP-948574928</td>
                            <td className="p-3 font-bold text-slate-800">增值税专用发票 (13%税率)</td>
                            <td className="p-3 text-right font-mono font-black text-slate-900">¥{((detailModalItem.budget || 100000) * 0.5).toLocaleString()}元</td>
                            <td className="p-3 text-center">
                              <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded text-[10px] font-bold">已开具并送达</span>
                            </td>
                            <td className="p-3 font-mono text-slate-500">2026-06-18</td>
                          </tr>
                          <tr>
                            <td className="p-3 font-mono font-bold text-slate-700">FP-948574929</td>
                            <td className="p-3 font-bold text-slate-800">增值税专用发票 (13%税率)</td>
                            <td className="p-3 text-right font-mono font-black text-slate-900">¥{((detailModalItem.budget || 100000) * 0.2).toLocaleString()}元</td>
                            <td className="p-3 text-center">
                              <span className="px-2 py-0.5 bg-blue-50 text-blue-700 border border-blue-200 rounded text-[10px] font-bold">处理中</span>
                            </td>
                            <td className="p-3 font-mono text-slate-500">2026-06-25</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {activeMainTab === 'project_info' && activeSubTab === 'project_collection' && (
                  <div className="space-y-4">
                    <span className="font-extrabold text-slate-800 text-sm block">收款进度与各期收款节点</span>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="border border-slate-150 p-4 rounded-xl bg-slate-50 text-left">
                        <span className="text-[10px] font-bold text-emerald-600 uppercase">第 1 期 (启动款)</span>
                        <div className="text-lg font-black text-slate-900 font-mono mt-1">¥{((detailModalItem.budget || 100000) * 0.3).toLocaleString()}元</div>
                        <div className="mt-3 flex items-center justify-between text-[11px]">
                          <span className="text-slate-400">应收时间: 2026-06-10</span>
                          <span className="text-emerald-700 font-extrabold bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">已收讫</span>
                        </div>
                      </div>
                      <div className="border border-slate-150 p-4 rounded-xl bg-slate-50 text-left">
                        <span className="text-[10px] font-bold text-blue-600 uppercase">第 2 期 (阶段交付款)</span>
                        <div className="text-lg font-black text-slate-900 font-mono mt-1">¥{((detailModalItem.budget || 100000) * 0.3).toLocaleString()}元</div>
                        <div className="mt-3 flex items-center justify-between text-[11px]">
                          <span className="text-slate-400">应收时间: 2026-09-15</span>
                          <span className="text-blue-700 font-extrabold bg-blue-50 px-1.5 py-0.5 rounded border border-blue-200">进行中</span>
                        </div>
                      </div>
                      <div className="border border-slate-150 p-4 rounded-xl bg-slate-50 text-left">
                        <span className="text-[10px] font-bold text-amber-600 uppercase">第 3 期 (尾款/验收款)</span>
                        <div className="text-lg font-black text-slate-900 font-mono mt-1">¥{((detailModalItem.budget || 100000) * 0.4).toLocaleString()}元</div>
                        <div className="mt-3 flex items-center justify-between text-[11px]">
                          <span className="text-slate-400">应收时间: 2026-12-31</span>
                          <span className="text-amber-700 font-extrabold bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200">待收</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeMainTab === 'project_info' && activeSubTab === 'project_purchase' && (
                  <div className="space-y-4">
                    <span className="font-extrabold text-slate-800 text-sm block">项目外采与技术采购核算</span>
                    <div className="border border-slate-150 p-4 rounded-xl bg-slate-50 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-left">
                      <div>
                        <span className="text-slate-400 font-bold block">拟支付外采预算总额</span>
                        <span className="text-xl font-mono font-black text-indigo-700 block mt-1">
                          ¥{(detailModalItem.outsourceAmount || 0).toLocaleString('zh-CN')}元
                        </span>
                      </div>
                      <div className="flex flex-col gap-1 md:text-right">
                        <span className="text-slate-400 font-bold block">拟采购主要方向</span>
                        <span className="font-extrabold text-slate-800 text-xs bg-white px-3 py-1 rounded border border-slate-200 inline-block w-fit md:ml-auto">
                          网络服务器加固与负载均衡测试服务
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {activeMainTab === 'basic_info' && (
                  <div className="space-y-6">
                    <span className="font-extrabold text-slate-800 text-sm block border-b border-slate-100 pb-2">客户基础情况档案</span>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                      <div className="bg-slate-50 p-4 rounded-xl">
                        <span className="text-slate-400 font-bold block mb-1">行业版图及客户分级</span>
                        <span className="font-extrabold text-slate-800 text-xs block">智慧政务及公安业务 / 核心级大客户</span>
                      </div>
                      <div className="bg-slate-50 p-4 rounded-xl">
                        <span className="text-slate-400 font-bold block mb-1">地理行政区域归属</span>
                        <span className="font-extrabold text-slate-800 text-xs block">{detailModalItem.region || '四川省/成都'}</span>
                      </div>
                      <div className="bg-slate-50 p-4 rounded-xl">
                        <span className="text-slate-400 font-bold block mb-1">康奈专属统计单元</span>
                        <span className="font-extrabold text-indigo-700 text-xs block">{detailModalItem.statUnit || '川客核心单元'}</span>
                      </div>
                      <div className="bg-slate-50 p-4 rounded-xl">
                        <span className="text-slate-400 font-bold block mb-1">直管客户经理</span>
                        <span className="font-extrabold text-slate-800 text-xs block">{detailModalItem.customerManager || detailModalItem.manager || '朱雀'}</span>
                      </div>
                    </div>
                  </div>
                )}

                {activeMainTab === 'accounts' && (
                  <div className="space-y-6">
                    <span className="font-extrabold text-slate-800 text-sm block border-b border-slate-100 pb-2">客户银行账号与发票基础信息</span>
                    <div className="bg-slate-50 p-4 rounded-xl space-y-3 text-left">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <span className="text-slate-400 font-bold block mb-1">对方银行账户名称</span>
                          <span className="font-extrabold text-slate-800 text-xs block">中国工商银行成都高新区分局</span>
                        </div>
                        <div>
                          <span className="text-slate-400 font-bold block mb-1">开户支行</span>
                          <span className="font-extrabold text-slate-800 text-xs block">中国工商银行成都高新支行</span>
                        </div>
                        <div>
                          <span className="text-slate-400 font-bold block mb-1">银行卡号/结算账户</span>
                          <span className="font-mono font-extrabold text-slate-800 text-xs block">622202888888384920</span>
                        </div>
                        <div>
                          <span className="text-slate-400 font-bold block mb-1">客户纳税人识别号 (信用代码)</span>
                          <span className="font-mono font-extrabold text-slate-800 text-xs block">91510100MA6XXXXXXY</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeMainTab === 'visits' && (
                  <div className="space-y-4 text-left">
                    <span className="font-extrabold text-slate-800 text-sm block">客户定期履职拜访记录</span>
                    <div className="border border-slate-200 rounded-xl p-4 space-y-3 bg-slate-50/50">
                      <div className="flex items-center justify-between text-[11px] font-bold text-slate-400">
                        <span>拜访人：{detailModalItem.manager || '朱雀'}</span>
                        <span>拜访时间：2026-06-15</span>
                      </div>
                      <p className="text-slate-700 leading-relaxed font-medium">
                        <strong>拜访目的：</strong>产品中后期进度沟通及追加预算意向了解。<br />
                        <strong>反馈纪要：</strong>客户对当前系统的安全审计模块反应良好，愿意在下阶段服务中继续深化合作。
                      </p>
                    </div>
                  </div>
                )}

                {activeMainTab === 'wechat' && (
                  <div className="space-y-4 text-left">
                    <span className="font-extrabold text-slate-800 text-sm block">微信联络群建设情况</span>
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex items-center justify-between">
                      <div>
                        <span className="font-extrabold text-slate-800 block text-xs">群聊名称: Konne.cn {detailModalItem.shortName || '客户'} 支持专属服务群</span>
                        <span className="text-slate-400 mt-1 block">建联状态：已建联（包含双方核心责任人共 8 人）</span>
                      </div>
                      <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 rounded-full font-bold border border-emerald-200 text-[10px]">运行中</span>
                    </div>
                  </div>
                )}

                {activeMainTab === 'expenditure' && (
                  <div className="space-y-4 text-left">
                    <span className="font-extrabold text-slate-800 text-sm block">客户年度历史累计支出 (签约总额)</span>
                    <div className="grid grid-cols-3 gap-4 font-mono">
                      <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                        <span className="text-[10px] text-slate-400 block font-sans">2024年支出</span>
                        <span className="text-sm font-extrabold text-slate-800">¥12,500,000</span>
                      </div>
                      <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                        <span className="text-[10px] text-slate-400 block font-sans">2025年支出</span>
                        <span className="text-sm font-extrabold text-slate-800">¥38,000,000</span>
                      </div>
                      <div className="bg-blue-50 p-3 rounded-lg border border-blue-100">
                        <span className="text-[10px] text-blue-500 block font-sans">2026年(至本月)</span>
                        <span className="text-sm font-extrabold text-blue-700">¥{(detailModalItem.budget || 100000).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                )}

                {activeMainTab === 'services' && (
                  <div className="space-y-4 text-left">
                    <span className="font-extrabold text-slate-800 text-sm block">技术售后及运行维护支持</span>
                    <div className="bg-slate-50 p-4 rounded-xl space-y-2 border border-slate-200">
                      <span className="text-slate-400 font-bold block">现行技术服务保障等级 (SLA)</span>
                      <p className="text-slate-700 leading-relaxed font-medium">
                        <strong>服务级别：</strong>7x24 专属应急支持 (响应时间 &lt; 15分钟)<br />
                        <strong>服务团队：</strong>Konne售后第二敏捷梯队（现场/远程双保障）
                      </p>
                    </div>
                  </div>
                )}

                {activeMainTab === 'contacts' && (
                  <div className="space-y-4 text-left animate-in fade-in duration-200">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                      <span className="font-extrabold text-slate-800 text-sm block">客户关键联系人信息 (Contacts)</span>
                      <button
                        onClick={() => startAddingContact(detailModalItem.id)}
                        className="px-3 py-1.5 text-blue-600 border border-blue-200 hover:border-blue-400 bg-blue-50/30 hover:bg-blue-50 hover:text-blue-700 rounded-lg text-xs font-black cursor-pointer transition-all flex items-center gap-1.5 select-none"
                      >
                        <Plus size={13} className="shrink-0" />
                        <span>新增联系人</span>
                      </button>
                    </div>
                    <div className="grid grid-cols-1 gap-4">
                      {(() => {
                        const projKey = contactsMap[detailModalItem.id] ? detailModalItem.id : 'default';
                        const list = contactsMap[projKey] || [];

                        return list.map((contact, index) => {
                          const borderStyleObj: React.CSSProperties = {};
                          if (index === 0) {
                            borderStyleObj.borderStyle = 'solid';
                            borderStyleObj.borderColor = '#ccd6d9';
                          } else if (index === 1 || index === 2) {
                            borderStyleObj.borderColor = '#ccd6d9';
                          }
                          return (
                            <div key={index} className="bg-slate-50 p-4 pb-12 xl:pb-4 xl:pr-20 rounded-xl border border-slate-150 relative overflow-hidden flex flex-col xl:flex-row xl:items-center gap-4" style={borderStyleObj}>
                              {contact.contactType === '决策人' && (
                                <span className="absolute top-0 right-0 px-2.5 py-0.5 bg-blue-500 text-white text-[9px] font-black uppercase rounded-bl-lg z-10">
                                  决策人
                                </span>
                              )}
                              {contact.contactType === '线人' && (
                                <span className="absolute top-0 right-0 px-2.5 py-0.5 bg-amber-500 text-white text-[9px] font-black uppercase rounded-bl-lg z-10">
                                  线人
                                </span>
                              )}
                              
                              {/* Left Section: WeChat Avatar Column */}
                              <div className="flex flex-col items-center justify-center shrink-0 w-24 py-2 bg-white border border-slate-150 rounded-xl shadow-sm">
                                {contact.wechatLinked ? (
                                  <div className="flex flex-col items-center gap-1.5 w-full">
                                    {/* Emerald themed avatar representing active linked WeChat */}
                                    <div className="relative">
                                      <div className="w-11 h-11 rounded-full bg-emerald-50 border-2 border-emerald-400 flex items-center justify-center text-emerald-700 font-extrabold text-sm shadow-sm select-none">
                                        {contact.name.substring(0, 1)}
                                      </div>
                                      {/* Active online icon badge */}
                                      <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full ring-2 ring-white bg-emerald-500" />
                                    </div>
                                    <span className="text-[10px] text-emerald-600 font-black tracking-tight text-center px-1 truncate w-full" title={contact.wechatName}>
                                      {contact.wechatName}
                                    </span>
                                  </div>
                                ) : (
                                  <div className="flex flex-col items-center gap-1.5 w-full">
                                    {/* Soft gray avatar representing unlinked status with a plus icon */}
                                    <div className="relative">
                                      <div className="w-11 h-11 rounded-full bg-slate-50 border-2 border-slate-200 flex items-center justify-center text-slate-400 font-extrabold text-lg select-none">
                                        +
                                      </div>
                                      {/* Inactive offline badge */}
                                      <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full ring-2 ring-white bg-slate-300" />
                                    </div>
                                    <span className="text-[10px] text-slate-400 font-bold tracking-tight text-center px-1 truncate w-full">
                                      未关联微信
                                    </span>
                                  </div>
                                )}
                              </div>

                              {/* Middle-Left Section: Contact details */}
                              <div className="w-full xl:w-56 shrink-0 flex flex-col justify-center">
                                <div>
                                  <div className="flex items-center gap-1.5 flex-wrap">
                                    <span className="font-extrabold text-slate-800 text-sm">{contact.name}</span>
                                    <span className="text-[10px] bg-slate-200/80 text-slate-600 px-1.5 py-0.5 rounded font-bold">{contact.role}</span>
                                    {/* Status badge: 在岗 is green, 调离 and 删除 are red */}
                                    <span className={`px-1.5 py-0.5 text-[10px] font-bold rounded select-none transition-colors ${
                                      contact.status === '在岗' 
                                        ? 'bg-emerald-500 text-white' 
                                        : 'bg-red-500 text-white'
                                    }`}>
                                      {contact.status || '在岗'}
                                    </span>
                                  </div>
                                </div>
                                <div className="h-px bg-slate-200/50 my-2"></div>
                                <div className="flex flex-col gap-1 text-[11px] text-slate-500 font-medium">
                                  <div className="flex items-center gap-1.5">
                                    <span className="font-bold text-slate-400">态度：</span>
                                    {/* Stance badge: 支持我方 green, 不明确 blue, 支持竞品 red */}
                                    <span className={`px-1.5 py-0.5 text-[10px] font-bold rounded select-none transition-colors ${
                                      contact.stance === '支持我方' 
                                        ? 'bg-emerald-500 text-white' 
                                        : contact.stance === '不明确' 
                                          ? 'bg-blue-500 text-white' 
                                          : 'bg-red-500 text-white'
                                    }`}>
                                      {contact.stance || '不明确'}
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-1.5 mt-1">
                                    <span className="font-bold text-slate-400">电话：</span>
                                    <span className="font-mono text-slate-700 font-bold">{contact.phone}</span>
                                  </div>
                                  <div className="flex items-center gap-1.5">
                                    <span className="font-bold text-slate-400">兴趣爱好：</span>
                                    <span className="text-slate-700 font-bold">{contact.hobby}</span>
                                  </div>
                                </div>
                              </div>

                              {/* Middle Section: Remarks (备注) */}
                              <div className="flex-1 min-w-[180px] w-full">
                                <div className="border border-slate-200 rounded-lg p-2.5 bg-slate-50/50 min-h-[4.5rem] flex items-start gap-1.5">
                                  <span className="text-xs font-bold text-blue-600 shrink-0 select-none mt-0.5">备注:</span>
                                  <span className="text-xs text-slate-700 font-medium leading-relaxed">
                                    {contact.remark || <span className="text-slate-300 italic font-normal">暂无备注内容</span>}
                                  </span>
                                </div>
                              </div>

                              {/* Action buttons positioned absolutely at the bottom right */}
                              <div className="absolute bottom-3 right-3 flex items-center gap-1.5 z-10">
                                <button
                                  onClick={() => startEditingContact(detailModalItem.id, contact)}
                                  className="p-1.5 text-blue-600 border border-blue-200 rounded-lg bg-white hover:bg-blue-50/50 transition-colors cursor-pointer select-none flex items-center justify-center shadow-sm"
                                  title="编辑"
                                >
                                  <Pencil size={12} className="shrink-0" />
                                </button>
                                <button
                                  onClick={() => setActiveHistoryContact({ name: contact.name, logs: contact.history || [] })}
                                  className="p-1.5 text-slate-500 border border-slate-200 rounded-lg bg-white hover:bg-slate-50 hover:text-slate-700 transition-colors cursor-pointer select-none flex items-center justify-center shadow-sm"
                                  title="历史"
                                >
                                  <History size={12} className="shrink-0" />
                                </button>
                              </div>
                            </div>
                          );
                        });
                      })()}
                    </div>
                  </div>
                )}

                {activeMainTab === 'system' && (
                  <div className="space-y-4 text-left animate-in fade-in duration-200">
                    <span className="font-extrabold text-slate-800 text-sm block">业务支撑系统及接口集成 (Systems)</span>
                    <div className="space-y-3">
                      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-extrabold text-slate-800 text-xs">康奈Konne.cn CRM 开放接口对接</span>
                            <span className="px-1.5 py-0.5 bg-blue-50 text-blue-600 rounded text-[9px] font-black border border-blue-150">已建立联接</span>
                          </div>
                          <span className="text-[10px] text-slate-400 font-semibold block">接口令牌(Token): XA**********9500 | 运行状态: 顺畅</span>
                        </div>
                        <div className="flex flex-col text-left sm:text-right shrink-0">
                          <span className="text-[9px] font-bold text-slate-400 uppercase">最后同步</span>
                          <span className="font-mono text-slate-600 font-bold text-[11px]">2026-06-30 14:15</span>
                        </div>
                      </div>

                      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-extrabold text-slate-800 text-xs">四川/陕西省智慧政务云平台审计总线</span>
                            <span className="px-1.5 py-0.5 bg-emerald-50 text-emerald-600 rounded text-[9px] font-black border border-emerald-150">运行中</span>
                          </div>
                          <span className="text-[10px] text-slate-400 font-semibold block">运行环境: 生产集群 | 历史可用率: 99.98%</span>
                        </div>
                        <div className="flex flex-col text-left sm:text-right shrink-0">
                          <span className="text-[9px] font-bold text-slate-400 uppercase">部署版本</span>
                          <span className="font-mono text-slate-600 font-bold text-[11px]">v2.4.12-prod</span>
                        </div>
                      </div>

                      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-extrabold text-slate-800 text-xs">内卷业务台账系统集成</span>
                            <span className="px-1.5 py-0.5 bg-emerald-50 text-emerald-600 rounded text-[9px] font-black border border-emerald-150">已上线</span>
                          </div>
                          <span className="text-[10px] text-slate-400 font-semibold block">集成协议: HTTPS/TLS 1.3 | 数据流向: 双向同步</span>
                        </div>
                        <div className="flex flex-col text-left sm:text-right shrink-0">
                          <span className="text-[9px] font-bold text-slate-400 uppercase">健康度</span>
                          <span className="text-emerald-600 font-black text-[11px]">99% (正常)</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeMainTab === 'fast_do' && (
                  <div className="space-y-4 text-left">
                    <span className="font-extrabold text-slate-800 text-sm block">快速履职跟进任务 (FastDo)</span>
                    <div className="space-y-2.5">
                      <label className="flex items-center gap-2 bg-slate-50 p-3 rounded-lg border border-slate-200 hover:bg-slate-100 cursor-pointer select-none">
                        <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer" />
                        <span className="text-xs text-slate-700 font-extrabold">完成第一阶段边界安全加固测试并交付报告</span>
                      </label>
                      <label className="flex items-center gap-2 bg-slate-50 p-3 rounded-lg border border-slate-200 hover:bg-slate-100 cursor-pointer select-none">
                        <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer" />
                        <span className="text-xs text-slate-700 font-extrabold">与客户确认追加采购网格化安防测试项的最终工时</span>
                      </label>
                      <label className="flex items-center gap-2 bg-slate-50 p-3 rounded-lg border border-slate-200 hover:bg-slate-100 cursor-pointer select-none">
                        <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer" />
                        <span className="text-xs text-slate-700 font-extrabold">录入第二阶段回款核决单，开始提交发票申请</span>
                      </label>
                      <label className="flex items-center gap-2 bg-slate-50 p-3 rounded-lg border border-slate-200 hover:bg-slate-100 cursor-pointer select-none">
                        <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer" />
                        <span className="text-xs text-slate-700 font-extrabold">微信群聊推送本周安全合规配置可用率简报</span>
                      </label>
                    </div>
                  </div>
                )}
              </div>

              {/* Footer Actions */}
              <div className="flex items-center justify-end gap-3 px-6 py-4 bg-slate-50/50 border-t border-slate-100 shrink-0">
                <button
                  onClick={() => setDetailModalItem(null)}
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-lg cursor-pointer transition-colors text-xs shadow-md"
                >
                  完成并返回台账
                </button>
              </div>
            </div>
          )}

          {/* Contact history logs modal */}
          {activeHistoryContact && (
            <div className="fixed inset-0 z-[60] bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
              <div className="absolute inset-0" onClick={() => setActiveHistoryContact(null)}></div>
              <div className="bg-white rounded-xl border border-slate-200 shadow-xl overflow-hidden max-w-xl w-full relative z-[60] animate-in zoom-in-95 duration-200 text-left">
                <div className="bg-slate-900 px-5 py-4 flex items-center justify-between">
                  <span className="text-white text-sm font-black tracking-wider">
                    联系人状态变更历史 - {activeHistoryContact.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveHistoryContact(null)}
                    className="text-slate-400 hover:text-white transition-colors cursor-pointer text-lg leading-none"
                  >
                    &times;
                  </button>
                </div>
                <div className="p-6 flex flex-col gap-4">
                  <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
                    {activeHistoryContact.logs && activeHistoryContact.logs.length > 0 ? (
                      activeHistoryContact.logs.map((log, lIdx) => {
                        let parsed: any = null;
                        try {
                          if (log.startsWith('{') && log.endsWith('}')) {
                            parsed = JSON.parse(log);
                          }
                        } catch (e) {
                          // ignore
                        }

                        if (parsed) {
                          return (
                            <div key={lIdx} className="border-l-2 border-blue-500 pl-4 py-1 relative">
                              <span className="absolute -left-[6px] top-1.5 block h-2.5 w-2.5 rounded-full bg-blue-500" />
                              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                                <span className="text-[11px] font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md font-bold animate-pulse">
                                  {parsed.time}
                                </span>
                                <span className="text-[10px] text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-md font-black">
                                  操作人: {parsed.editor}
                                </span>
                              </div>
                              
                              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-2.5 text-[11px]">
                                <div className="text-[10px] font-black text-slate-400 uppercase tracking-wider border-b border-slate-200/60 pb-1 flex items-center gap-1.5">
                                  <span className="text-blue-500">●</span>
                                  <span>修改前快照数据 (Before Edit)</span>
                                </div>
                                
                                <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-slate-600">
                                  <div>
                                    <span className="font-bold text-slate-400">姓名：</span>
                                    <span className="text-slate-800 font-extrabold">{parsed.before.name}</span>
                                  </div>
                                  <div>
                                    <span className="font-bold text-slate-400">职务：</span>
                                    <span className="text-slate-800 font-extrabold">{parsed.before.role}</span>
                                  </div>
                                  <div className="col-span-2">
                                    <span className="font-bold text-slate-400">部门：</span>
                                    <span className="text-slate-700 font-semibold">{parsed.before.dept || '无'}</span>
                                  </div>
                                  <div>
                                    <span className="font-bold text-slate-400">电话：</span>
                                    <span className="font-mono text-slate-700 font-semibold">{parsed.before.phone || '无'}</span>
                                  </div>
                                  <div>
                                    <span className="font-bold text-slate-400">爱好：</span>
                                    <span className="text-slate-700 font-semibold">{parsed.before.hobby || '无'}</span>
                                  </div>
                                  <div>
                                    <span className="font-bold text-slate-400">状态：</span>
                                    <span className={`px-1.5 py-0.5 rounded text-[10px] font-black ${
                                      parsed.before.status === '在岗' ? 'bg-emerald-50 text-emerald-600 border border-emerald-200' : 'bg-red-50 text-red-600 border border-red-200'
                                    }`}>{parsed.before.status}</span>
                                  </div>
                                  <div>
                                    <span className="font-bold text-slate-400">态度：</span>
                                    <span className={`px-1.5 py-0.5 rounded text-[10px] font-black ${
                                      parsed.before.stance === '支持我方' 
                                        ? 'bg-emerald-50 text-emerald-600 border border-emerald-200' 
                                        : parsed.before.stance === '不明确' 
                                          ? 'bg-blue-50 text-blue-600 border border-blue-200' 
                                          : 'bg-red-50 text-red-600 border border-red-200'
                                    }`}>{parsed.before.stance}</span>
                                  </div>
                                  <div className="col-span-2">
                                    <span className="font-bold text-slate-400">微信关联：</span>
                                    <span className="font-semibold text-slate-700">
                                      {parsed.before.wechatLinked ? `已关联 (昵称: ${parsed.before.wechatName})` : '未关联'}
                                    </span>
                                  </div>
                                </div>
                                
                                <div className="border-t border-slate-200/60 pt-2 text-slate-600">
                                  <span className="font-bold text-slate-400 block mb-0.5">备注：</span>
                                  <span className="text-slate-700 leading-relaxed font-medium block bg-white p-2 rounded border border-slate-150">
                                    {parsed.before.remark || <span className="text-slate-300 italic font-normal">暂无备注内容</span>}
                                  </span>
                                </div>
                              </div>
                            </div>
                          );
                        }

                        return (
                          <div key={lIdx} className="flex gap-2.5 items-start text-xs text-slate-600 font-medium border-l-2 border-slate-200 pl-4 py-1.5 relative">
                            <span className="absolute -left-[5px] top-2.5 block h-2 w-2 rounded-full bg-slate-300" />
                            <p className="font-mono text-slate-600">{log}</p>
                          </div>
                        );
                      })
                    ) : (
                      <span className="text-xs text-slate-400 font-bold block text-center py-4">
                        暂无变更历史
                      </span>
                    )}
                  </div>
                  <div className="flex justify-end pt-4 mt-2 border-t border-slate-150">
                    <button
                      type="button"
                      onClick={() => setActiveHistoryContact(null)}
                      className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-black cursor-pointer transition-colors"
                    >
                      关闭
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Contact editing modal */}
          {editingContact && (
            <div className="fixed inset-0 z-[60] bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
              <div className="absolute inset-0" onClick={() => setEditingContact(null)}></div>
              <div className="bg-white rounded-xl border border-slate-200 shadow-xl overflow-hidden max-w-lg w-full relative z-[60] animate-in zoom-in-95 duration-200 text-left">
                <div className="bg-slate-900 px-5 py-4 flex items-center justify-between">
                  <span className="text-white text-sm font-black tracking-wider">
                    编辑联系人属性 - {editingContact.contact.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => setEditingContact(null)}
                    className="text-slate-400 hover:text-white transition-colors cursor-pointer text-lg leading-none"
                  >
                    &times;
                  </button>
                </div>
                <div className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
                  <div className="grid grid-cols-2 gap-3">
                    {/* Name */}
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">联系人姓名</label>
                      <input
                        type="text"
                        value={editingName}
                        onChange={(e) => setEditingName(e.target.value)}
                        className="w-full px-3 py-2 text-xs font-bold border border-slate-200 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
                      />
                    </div>

                    {/* Role */}
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">职务/角色</label>
                      <input
                        type="text"
                        value={editingRole}
                        onChange={(e) => setEditingRole(e.target.value)}
                        className="w-full px-3 py-2 text-xs font-bold border border-slate-200 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {/* Department */}
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">所在部门/科室</label>
                      <input
                        type="text"
                        value={editingDept}
                        onChange={(e) => setEditingDept(e.target.value)}
                        className="w-full px-3 py-2 text-xs font-bold border border-slate-200 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">电话号码</label>
                      <input
                        type="text"
                        value={editingPhone}
                        onChange={(e) => setEditingPhone(e.target.value)}
                        className="w-full px-3 py-2 text-xs font-bold border border-slate-200 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-400 font-mono"
                      />
                    </div>
                  </div>

                  {/* Hobby */}
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">兴趣爱好/偏好</label>
                    <input
                      type="text"
                      value={editingHobby}
                      onChange={(e) => setEditingHobby(e.target.value)}
                      className="w-full px-3 py-2 text-xs font-bold border border-slate-200 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
                      placeholder="如：钓鱼、书法、茶道等"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3 border-t border-slate-100 pt-3">
                    {/* Status select */}
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">当前在岗状态</label>
                      <select
                        value={editingStatus}
                        onChange={(e) => setEditingStatus(e.target.value)}
                        className="w-full px-3 py-2 text-xs font-bold border border-slate-200 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-400 cursor-pointer"
                      >
                        <option value="在岗">在岗</option>
                        <option value="调离">调离</option>
                        <option value="删除">删除</option>
                      </select>
                    </div>

                    {/* Stance select */}
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">合作支持态度</label>
                      <select
                        value={editingStance}
                        onChange={(e) => setEditingStance(e.target.value)}
                        className="w-full px-3 py-2 text-xs font-bold border border-slate-200 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-400 cursor-pointer"
                      >
                        <option value="支持我方">支持我方</option>
                        <option value="不明确">不明确</option>
                        <option value="支持竞品">支持竞品</option>
                      </select>
                    </div>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-150 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-slate-600">关联微信状态</span>
                      <label className="relative inline-flex items-center cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={editingWechatLinked}
                          onChange={(e) => setEditingWechatLinked(e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-500"></div>
                      </label>
                    </div>
                    {editingWechatLinked && (
                      <div className="animate-in slide-in-from-top-1 duration-150">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">微信昵称 / 签名</label>
                        <input
                          type="text"
                          value={editingWechatName}
                          onChange={(e) => setEditingWechatName(e.target.value)}
                          className="w-full px-3 py-1.5 text-xs font-bold border border-slate-200 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
                          placeholder="微信昵称"
                        />
                      </div>
                    )}
                  </div>

                  {/* Remark text area */}
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">重要备注信息</label>
                    <textarea
                      value={editingRemark}
                      onChange={(e) => setEditingRemark(e.target.value)}
                      placeholder="输入该联系人的核心关注、背景偏好、公关突破口等备注..."
                      className="w-full h-24 p-3 text-xs border border-slate-200 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-400 resize-none leading-normal"
                    />
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-slate-150">
                    <button
                      type="button"
                      onClick={resetEditingForm}
                      className="px-4 py-2 border border-amber-200 text-amber-600 bg-amber-50/40 hover:bg-amber-50 rounded-lg text-xs font-black cursor-pointer transition-colors"
                    >
                      重置
                    </button>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingContact(null)}
                        className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-black cursor-pointer transition-colors"
                      >
                        取消
                      </button>
                      <button
                        type="button"
                        onClick={saveContactEdits}
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-black cursor-pointer transition-colors shadow-sm"
                      >
                        保存修改
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Contact adding modal */}
          {isAddingContact && (
            <div className="fixed inset-0 z-[60] bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
              <div className="absolute inset-0" onClick={() => setIsAddingContact(null)}></div>
              <div className="bg-white rounded-xl border border-slate-200 shadow-xl overflow-hidden max-w-lg w-full relative z-[60] animate-in zoom-in-95 duration-200 text-left">
                <div className="bg-slate-900 px-5 py-4 flex items-center justify-between">
                  <span className="text-white text-sm font-black tracking-wider flex items-center gap-2">
                    <Plus size={16} className="text-blue-400 shrink-0" />
                    <span>新增关键联系人</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsAddingContact(null)}
                    className="text-slate-400 hover:text-white transition-colors cursor-pointer text-lg leading-none"
                  >
                    &times;
                  </button>
                </div>
                <div className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
                  <div className="grid grid-cols-2 gap-3">
                    {/* Name */}
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">联系人姓名 <span className="text-red-500">*</span></label>
                      <input
                        type="text"
                        value={editingName}
                        onChange={(e) => setEditingName(e.target.value)}
                        placeholder="如：王科长"
                        className="w-full px-3 py-2 text-xs font-bold border border-slate-200 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
                      />
                    </div>

                    {/* Role */}
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">职务/角色 <span className="text-red-500">*</span></label>
                      <input
                        type="text"
                        value={editingRole}
                        onChange={(e) => setEditingRole(e.target.value)}
                        placeholder="如：信息化科 科长"
                        className="w-full px-3 py-2 text-xs font-bold border border-slate-200 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {/* Department */}
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">所在部门/科室</label>
                      <input
                        type="text"
                        value={editingDept}
                        onChange={(e) => setEditingDept(e.target.value)}
                        placeholder="如：信息化处"
                        className="w-full px-3 py-2 text-xs font-bold border border-slate-200 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">电话号码</label>
                      <input
                        type="text"
                        value={editingPhone}
                        onChange={(e) => setEditingPhone(e.target.value)}
                        placeholder="如：138-0928-8888"
                        className="w-full px-3 py-2 text-xs font-bold border border-slate-200 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-400 font-mono"
                      />
                    </div>
                  </div>

                  {/* Hobby */}
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">兴趣爱好/偏好</label>
                    <input
                      type="text"
                      value={editingHobby}
                      onChange={(e) => setEditingHobby(e.target.value)}
                      className="w-full px-3 py-2 text-xs font-bold border border-slate-200 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
                      placeholder="如：钓鱼、书法、茶道等"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3 border-t border-slate-100 pt-3">
                    {/* Status select */}
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">当前在岗状态</label>
                      <select
                        value={editingStatus}
                        onChange={(e) => setEditingStatus(e.target.value)}
                        className="w-full px-3 py-2 text-xs font-bold border border-slate-200 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-400 cursor-pointer"
                      >
                        <option value="在岗">在岗</option>
                        <option value="调离">调离</option>
                        <option value="删除">删除</option>
                      </select>
                    </div>

                    {/* Stance select */}
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">合作支持态度</label>
                      <select
                        value={editingStance}
                        onChange={(e) => setEditingStance(e.target.value)}
                        className="w-full px-3 py-2 text-xs font-bold border border-slate-200 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-400 cursor-pointer"
                      >
                        <option value="支持我方">支持我方</option>
                        <option value="不明确">不明确</option>
                        <option value="支持竞品">支持竞品</option>
                      </select>
                    </div>
                  </div>

                  {/* Contact Type / Classification selection */}
                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-150 space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-600 block">联系人分类</label>
                    <span className="text-[9px] text-slate-400 block mb-1">设置为决策人或线人，或者留空（无分类）</span>
                    <select
                      value={editingContactType}
                      onChange={(e) => setEditingContactType(e.target.value)}
                      className="w-full px-3 py-1.5 text-xs font-bold border border-slate-200 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-400 cursor-pointer"
                    >
                      <option value="">留空 (无分类)</option>
                      <option value="决策人">决策人</option>
                      <option value="线人">线人</option>
                    </select>
                  </div>

                  {/* WeChat linking toggle */}
                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-150 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-[11px] font-bold text-slate-600 block">关联微信状态</span>
                        <span className="text-[9px] text-slate-400 block">启用该联系人对应的微信状态</span>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={editingWechatLinked}
                          onChange={(e) => setEditingWechatLinked(e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-500"></div>
                      </label>
                    </div>
                    {editingWechatLinked && (
                      <div className="animate-in slide-in-from-top-1 duration-150">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">微信昵称 / 签名</label>
                        <input
                          type="text"
                          value={editingWechatName}
                          onChange={(e) => setEditingWechatName(e.target.value)}
                          className="w-full px-3 py-1.5 text-xs font-bold border border-slate-200 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
                          placeholder="输入微信昵称或签名"
                        />
                      </div>
                    )}
                  </div>

                  {/* Remark text area */}
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">重要备注信息</label>
                    <textarea
                      value={editingRemark}
                      onChange={(e) => setEditingRemark(e.target.value)}
                      placeholder="输入该联系人的核心关注、背景偏好、公关突破口等备注..."
                      className="w-full h-24 p-3 text-xs border border-slate-200 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-400 resize-none leading-normal"
                    />
                  </div>

                  <div className="flex justify-end items-center pt-4 border-t border-slate-150 gap-2">
                    <button
                      type="button"
                      onClick={() => setIsAddingContact(null)}
                      className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-black cursor-pointer transition-colors"
                    >
                      取消
                    </button>
                    <button
                      type="button"
                      onClick={saveNewContact}
                      disabled={!editingName || !editingRole}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-black cursor-pointer transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      确认新增
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col overflow-y-auto bg-slate-50 select-text" id="business_modules_viewport">
      <div className="p-6 max-w-[1600px] w-full mx-auto flex flex-col gap-6">
        
        {/* Header Line with icon title and description */}
        <div className="flex items-center justify-between bg-white p-5 rounded-xl border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.01)]">
          <div className="flex items-center gap-3">
            <span className="p-2 bg-blue-50 text-blue-600 rounded-lg">
              {activeConfig.icon}
            </span>
            <div>
              <h1 className="text-base font-bold text-slate-800 tracking-tight flex items-center gap-2">
                <span>{activeConfig.title}</span>
                {currentMenu !== MenuItem.ProjList && currentMenu !== MenuItem.ProjPendingList && currentMenu !== MenuItem.PaymentPendingList && currentMenu !== MenuItem.PaymentCompletedList && currentMenu !== MenuItem.InvoiceCompletedList && (
                  <span className="text-[10px] bg-blue-600/10 text-blue-700 px-1.5 py-0.5 rounded font-bold font-mono">WORKSPACE</span>
                )}
              </h1>
              <p className="text-xs text-slate-400 mt-0.5">{activeConfig.intro}</p>
            </div>
          </div>
          
          {(currentMenu === MenuItem.ProjList || currentMenu === MenuItem.ProjPendingList || currentMenu === MenuItem.PaymentPendingList || currentMenu === MenuItem.PaymentCompletedList || currentMenu === MenuItem.InvoiceCompletedList) ? (
            <div className="flex items-end gap-3.5">
              {/* Copied Tag Info */}
              {(() => {
                const info = getSelectedRegionAndSales(selectedStatUnitNode);
                return (
                  <div className="flex items-center gap-3 bg-blue-50/50 border border-blue-100/80 rounded-lg px-3.5 py-1.5 shadow-xs shrink-0 mb-[1px]">
                    <div className="text-xs text-slate-600 font-medium font-sans">
                      统计单元：<span className="font-bold text-slate-800 text-[14px]">{info.label}</span>
                    </div>
                    <div className="w-px h-3 bg-slate-200"></div>
                    <div className="text-xs text-slate-600 font-medium font-sans">
                      区域销售：<span className="font-bold text-blue-600">{info.sales}</span>
                    </div>
                  </div>
                );
              })()}

              <div className="flex flex-col gap-1.5 relative">
                <div className="relative">
                <button
                  type="button"
                  onClick={() => setStatUnitOpen(!statUnitOpen)}
                  className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg border bg-slate-50/50 text-left text-xs font-semibold shadow-sm transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-100
                    ${statUnitOpen ? 'border-blue-500 ring-2 ring-blue-100 bg-white' : 'border-slate-200 hover:border-slate-300'}`}
                  style={{ width: '202px', height: '38px' }}
                >
                  <div className="flex items-center gap-2 overflow-hidden">
                    <span className="p-1 rounded bg-blue-50 text-blue-600 shrink-0">
                      <MapPin className="w-3 h-3" />
                    </span>
                    <span className="text-[12px] font-bold text-slate-700 truncate font-sans tracking-wide">
                      {selectedStatUnitNode ? selectedStatUnitNode.path.join(' / ') : '请选择统计单元...'}
                    </span>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${statUnitOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Cascading Dropdown List */}
                {statUnitOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setStatUnitOpen(false)} />
                    <div className="absolute right-0 mt-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                      <div className="absolute top-[-5px] right-[55px] w-2.5 h-2.5 bg-white border-t border-l border-slate-200 rotate-45 z-50" />
                      <div className="bg-white rounded-xl border border-slate-200 shadow-2xl overflow-hidden flex divide-x divide-slate-100 min-h-[220px] w-max relative z-40">
                        {columnsData.map((colItems, colIdx) => (
                          <div key={colIdx} className="w-[180px] h-[260px] overflow-y-auto py-1.5 flex flex-col scrollbar-thin scrollbar-thumb-slate-200 bg-white">
                            {colItems.map((item) => {
                              const isActiveInPath = statUnitActivePath.some(p => p.id === item.id);
                              const isSelected = selectedStatUnitNode?.id === item.id;
                              const hasChildren = item.children && item.children.length > 0;

                              return (
                                <div
                                  key={item.id}
                                  onClick={() => {
                                    const newPath = statUnitActivePath.slice(0, colIdx);
                                    newPath.push(item);
                                    setStatUnitActivePath(newPath);
                                    setSelectedStatUnitNode(item);
                                    
                                    if (!hasChildren) {
                                      setTimeout(() => setStatUnitOpen(false), 200);
                                    }
                                  }}
                                  className={`group flex items-center justify-between px-3 py-2 text-xs transition-colors cursor-pointer select-none
                                    ${isActiveInPath 
                                      ? 'text-blue-600 font-bold bg-blue-50/20' 
                                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 font-medium'}`}
                                >
                                  <div className="flex items-center gap-2 min-w-0">
                                    <div className={`w-3 h-3 rounded-full border flex items-center justify-center shrink-0 transition-all duration-150
                                      ${isSelected 
                                        ? 'border-blue-600 bg-white' 
                                        : 'border-slate-300 bg-white'}`}>
                                      {isSelected && (
                                        <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                                      )}
                                    </div>
                                    <span className="truncate">{item.name}</span>
                                  </div>
                                  {hasChildren && (
                                    <ChevronRight className={`w-3 h-3 shrink-0 ${isActiveInPath ? 'text-blue-500' : 'text-slate-300 group-hover:text-slate-400'}`} />
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
          ) : (
            currentMenu !== MenuItem.InvoiceCompletedList && (
              <button
                onClick={() => {
                  if (currentMenu === MenuItem.PaymentCompletedList || currentMenu === MenuItem.InvoiceCompletedList) {
                    setShowCreateCompletedModal(true);
                  } else {
                    setShowMsg101Modal(true);
                  }
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium text-xs px-4 py-2 rounded-lg cursor-pointer transition-all flex items-center gap-1.5 shadow-sm"
              >
                <span>+ 提报/新建{activeConfig.title}</span>
              </button>
            )
          )}
        </div>

        {/* Card: 年度项目采购总金额 看板 */}
        {currentMenu === MenuItem.ProjProcurement && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-in fade-in slide-in-from-top-4 duration-500" id="procurement_row_target">
            
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-[0_1px_4px_rgba(0,0,0,0.02)] flex flex-col md:flex-row items-center gap-6 relative overflow-hidden group hover:shadow-md hover:bg-blue-50/10 hover:border-blue-100 transition-all duration-300">
              <div className="absolute right-0 top-0 w-24 h-24 bg-blue-50/30 rounded-full blur-2xl -mr-6 -mt-6"></div>
              
              {/* SVG Gauge circle left side */}
              <div className="relative shrink-0 flex items-center justify-center">
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="50"
                    stroke="#E2E8F0"
                    strokeWidth="10"
                    fill="transparent"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="50"
                    stroke="#2563EB"
                    strokeWidth="10"
                    fill="transparent"
                    strokeDasharray={2 * Math.PI * 50}
                    strokeDashoffset={((100 - procurementProgress) / 100) * (2 * Math.PI * 50)}
                    strokeLinecap="round"
                    className="transition-all duration-1000 ease-out"
                  />
                </svg>
                <div className="absolute flex flex-col items-center justify-center text-center">
                  <span className="text-2xl font-black text-slate-800">{procurementProgress.toFixed(1)}%</span>
                  <span className="text-[10px] text-slate-400 font-semibold tracking-wider">已采购进度</span>
                </div>
              </div>

              {/* Details right side */}
              <div className="flex-1 w-full flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-[14px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded shadow-sm tracking-wider uppercase">年度项目采购总金额</span>
                  <span className="text-slate-300 group-hover:text-blue-500 transition-colors">
                    <Target className="w-5 h-5" />
                  </span>
                </div>
                
                <div className="mt-4 flex flex-col gap-1">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-black text-slate-800 font-mono tracking-tight">
                      {formatCustomYuan(totalProcurementActual)}
                    </span>
                    <span className="text-xs text-slate-400 font-medium">/ 目标 {formatCustomYuan(totalProcurementTarget)}</span>
                  </div>
                  <p className="text-xs text-slate-400 font-medium">本期已确认及审批进程中所有项目设备物料、软硬件等资源采购总规模 (YTD)</p>
                </div>
              </div>
            </div>

            {/* Empty column placeholder of the grid to keep the card exactly at half-width */}
            <div className="hidden lg:block"></div>

          </div>
        )}

        {activeConfig.isBlank ? (
          <div className="bg-white rounded-xl border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.01)] p-20 flex flex-col items-center justify-center text-center gap-4 min-h-[400px]">
            <div className="p-4 bg-slate-50 text-slate-400 rounded-full">
              {activeConfig.icon}
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-slate-800 tracking-tight">暂无数据</h3>
              <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto leading-relaxed">
                当前板块数据为空。相关明细与自动化业务看板正在设计规划中，将在后期迭代上线，敬请期待！
              </p>
            </div>
          </div>
        ) : (
          <>
            {/* Filters Panel exactly in QuotationList style layout */}
        {(currentMenu === MenuItem.ProjList || currentMenu === MenuItem.ProjPendingList || currentMenu === MenuItem.PaymentPendingList || currentMenu === MenuItem.PaymentCompletedList || currentMenu === MenuItem.InvoiceCompletedList) ? (
          <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.01)] flex flex-col gap-4 animate-in fade-in duration-350">
            {/* First Row: 模糊搜索, 统计单元, 合同到期状态, 统计月份 */}
            <div className="flex flex-wrap items-end gap-6">
              
              {/* 1. 项目名称、ID */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-500">
                  {currentMenu === MenuItem.ProjPendingList ? '待签约项目名称' : '项目名称、ID'}
                </label>
                <div className="relative" style={{ width: '201px' }}>
                  <input
                    type="text"
                    value={fuzzySearchText}
                    onChange={e => setFuzzySearchText(e.target.value)}
                    placeholder="请输入项目名称或ID..."
                    className="w-full text-xs border border-slate-200 focus:border-blue-500 rounded-lg py-2.5 pl-9 pr-3 outline-none text-slate-700 bg-slate-50/50"
                    style={{ width: '201px' }}
                  />
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-[13px]" />
                </div>
              </div>

              {/* 3. 合同到期状态 / 签约状态 */}
              {(currentMenu === MenuItem.ProjList || currentMenu === MenuItem.PaymentPendingList || currentMenu === MenuItem.PaymentCompletedList || currentMenu === MenuItem.InvoiceCompletedList) ? (
                <>
                  {/* 3.1 客户名称 */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-slate-500">客户名称</label>
                    <input
                      type="text"
                      value={projCustNameFilter}
                      onChange={e => setProjCustNameFilter(e.target.value)}
                      placeholder="请输入客户名称或简称"
                      className="text-xs border border-slate-200 focus:border-blue-500 rounded-lg py-2.5 px-3 outline-none text-slate-700 bg-slate-50/50 h-[38px]"
                      style={{ width: '180px' }}
                    />
                  </div>

                  {currentMenu === MenuItem.ProjList && (
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold text-slate-500">合同到期状态</label>
                      <select
                        value={expiryFilter}
                        onChange={e => setExpiryFilter(e.target.value)}
                        className="text-xs border border-slate-200 focus:border-blue-500 rounded-lg py-2.5 px-3 outline-none text-slate-700 bg-slate-50/50 cursor-pointer h-[38px]"
                        style={{ width: '120px' }}
                      >
                        <option value="all">不限到期状态</option>
                        <option value="not_expired">未到期 (剩余大于60天)</option>
                        <option value="expiring_60">60天内到期</option>
                        <option value="expired">已到期 (已过期)</option>
                      </select>
                    </div>
                  )}
                </>
              ) : (
                <>
                  {/* 3.1 客户名称 */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-slate-500">客户名称</label>
                    <input
                      type="text"
                      value={projCustNameFilter}
                      onChange={e => setProjCustNameFilter(e.target.value)}
                      placeholder="请输入客户全称或简称"
                      className="text-xs border border-slate-200 focus:border-blue-500 rounded-lg py-2.5 px-3 outline-none text-slate-700 bg-slate-50/50 h-[38px]"
                      style={{ width: '180px' }}
                    />
                  </div>

                  {/* 3.2 签约状态 */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-slate-500">签约状态</label>
                    <select
                      value={projPendingStatusFilter}
                      onChange={e => setProjPendingStatusFilter(e.target.value)}
                      className="text-xs border border-slate-200 focus:border-blue-500 rounded-lg py-2.5 px-3 outline-none text-slate-700 bg-slate-50/50 cursor-pointer h-[38px]"
                      style={{ width: '120px' }}
                    >
                      <option value="waiting">等待签约</option>
                      <option value="canceled">已作废/删除</option>
                    </select>
                  </div>

                  {/* 3.3 项目类型 */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-slate-500">项目类型</label>
                    <select
                      value={projTypeFilter}
                      onChange={e => setProjTypeFilter(e.target.value)}
                      className="text-xs border border-slate-200 focus:border-blue-500 rounded-lg py-2.5 px-3 outline-none text-slate-700 bg-slate-50/50 cursor-pointer h-[38px]"
                      style={{ width: '120px' }}
                    >
                      <option value="all">全部</option>
                      <option value="单次项目">单次项目</option>
                      <option value="周期项目">周期项目</option>
                    </select>
                  </div>

                  {/* 3.4 项目属性 */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-slate-500">项目属性</label>
                    <div className="flex items-center gap-6 h-[38px]">
                      {/* TS项目 */}
                      <label className="flex items-center gap-2 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={isTSProjectFilter}
                          onChange={e => setIsTSProjectFilter(e.target.checked)}
                          className="w-4 h-4 rounded border-2 border-blue-500 text-blue-600 focus:ring-blue-500 cursor-pointer"
                        />
                        <span className="text-xs font-bold text-slate-900">TS项目</span>
                      </label>

                      {/* MG项目 */}
                      <label className="flex items-center gap-2 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={isMGProjectFilter}
                          onChange={e => setIsMGProjectFilter(e.target.checked)}
                          className="w-4 h-4 rounded border-2 border-blue-500 text-blue-600 focus:ring-blue-500 cursor-pointer"
                        />
                        <span className="text-xs font-bold text-slate-900">MG项目</span>
                      </label>

                      {/* 有外采项目 */}
                      <label className="flex items-center gap-2 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={hasOutsourceFilter}
                          onChange={e => setHasOutsourceFilter(e.target.checked)}
                          className="w-4 h-4 rounded border-2 border-blue-500 text-blue-600 focus:ring-blue-500 cursor-pointer"
                        />
                        <span className="text-xs font-bold text-slate-900">有外采项目</span>
                      </label>
                    </div>
                  </div>
                </>
              )}

              {/* 4. 统计月份 (Only for ProjList) */}
              {(currentMenu === MenuItem.ProjList || currentMenu === MenuItem.PaymentPendingList || currentMenu === MenuItem.PaymentCompletedList || currentMenu === MenuItem.InvoiceCompletedList) && (
                <div className="flex flex-col gap-1.5 relative">
                  <label className="text-xs font-semibold text-slate-500">
                    {currentMenu === MenuItem.InvoiceCompletedList ? '计划回款月份' : '统计月份筛选'}
                  </label>
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setMonthPickerOpen(!monthPickerOpen)}
                      className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg border bg-slate-50/50 text-left text-xs font-semibold shadow-sm transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-100 h-[38px] w-[140px]
                        ${monthPickerOpen ? 'border-blue-500 ring-2 ring-blue-100 bg-white' : 'border-slate-200 hover:border-slate-300'}`}
                    >
                      <span className="text-slate-700 font-bold truncate">
                        {(() => {
                          if (monthFilter === 'all') return '全部月份';
                          if (monthFilter === 'preset:today') return '今天';
                          if (monthFilter === 'preset:yesterday') return '昨天';
                          if (monthFilter === 'preset:week') return '本周';
                          if (monthFilter === 'preset:month') return '本月';
                          if (monthFilter === 'preset:lastMonth') return '上个月';
                          if (monthFilter === 'preset:year') return '本年度';
                          if (monthFilter === 'preset:lastYear') return '上年度';
                          return monthFilter;
                        })()}
                      </span>
                      <ChevronDown className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${monthPickerOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {/* Popover container */}
                    {monthPickerOpen && (
                      <>
                        <div className="fixed inset-0 z-40" onClick={() => setMonthPickerOpen(false)} />
                        <div className="absolute left-0 mt-2 z-50 bg-white rounded-xl border border-slate-200 shadow-2xl overflow-hidden flex animate-in fade-in slide-in-from-top-2 duration-150" style={{ width: '400px', height: '280px' }}>
                          
                          {/* Left Column: Quick presets */}
                          <div className="w-[120px] bg-slate-50 border-r border-slate-100 py-2 flex flex-col overflow-y-auto shrink-0 select-none">
                            {[
                              { label: '全部月份', val: 'all' },
                              { label: '今天', val: 'preset:today' },
                              { label: '昨天', val: 'preset:yesterday' },
                              { label: '本周', val: 'preset:week' },
                              { label: '本月', val: 'preset:month' },
                              { label: '上个月', val: 'preset:lastMonth' },
                              { label: '本年度', val: 'preset:year' },
                              { label: '上年度', val: 'preset:lastYear' },
                              { label: '自由选择', val: 'custom' },
                            ].map((p) => {
                              const isActive = p.val === 'custom' 
                                ? (!monthFilter.startsWith('preset:') && monthFilter !== 'all')
                                : (monthFilter === p.val);
                              return (
                                <button
                                  key={p.val}
                                  type="button"
                                  onClick={() => {
                                    if (p.val === 'custom') {
                                      // Default to 2026-06 if custom selected
                                      setMonthFilter('2026-06');
                                    } else {
                                      setMonthFilter(p.val);
                                      setMonthPickerOpen(false); // close for presets immediately
                                    }
                                  }}
                                  className={`w-full px-4 py-2 text-left text-xs font-bold transition-all cursor-pointer border-l-2
                                    ${isActive 
                                      ? 'bg-white text-blue-600 border-blue-600' 
                                      : 'text-slate-600 hover:bg-slate-100 border-transparent hover:text-slate-900'}`}
                                >
                                  {p.label}
                                </button>
                              );
                            })}
                          </div>

                          {/* Right Column: Month selector ("这边是个日期选择器") */}
                          <div className="flex-1 p-3 flex flex-col justify-between select-none bg-white">
                            <div className="flex items-center justify-between px-2 mb-2">
                              <button
                                type="button"
                                onClick={() => setPickerYear(prev => prev - 1)}
                                className="p-1 hover:bg-slate-100 rounded text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                              >
                                <ChevronLeft className="w-4 h-4" />
                              </button>
                              <span className="text-xs font-extrabold text-slate-700 tracking-wide font-sans">{pickerYear}年</span>
                              <button
                                type="button"
                                onClick={() => setPickerYear(prev => prev + 1)}
                                className="p-1 hover:bg-slate-100 rounded text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                              >
                                <ChevronRight className="w-4 h-4" />
                              </button>
                            </div>

                            <div className="grid grid-cols-3 gap-1.5 flex-1">
                              {Array.from({ length: 12 }, (_, i) => {
                                const mNum = i + 1;
                                const mStr = mNum < 10 ? `0${mNum}` : `${mNum}`;
                                const targetVal = `${pickerYear}-${mStr}`;
                                const isSelected = monthFilter === targetVal;
                                
                                return (
                                  <button
                                    key={i}
                                    type="button"
                                    onClick={() => {
                                      setMonthFilter(targetVal);
                                      setMonthPickerOpen(false); // Close after picking custom month
                                    }}
                                    className={`py-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center
                                      ${isSelected 
                                        ? 'bg-blue-600 text-white shadow-xs' 
                                        : 'text-slate-600 hover:bg-blue-50/50 hover:text-blue-600'}`}
                                  >
                                    {mNum}月
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                        </div>
                      </>
                    )}
                  </div>
                </div>
              )}

              {/* 5. 客户经理 (Only for ProjList) */}
              {(currentMenu === MenuItem.ProjList || currentMenu === MenuItem.PaymentPendingList || currentMenu === MenuItem.PaymentCompletedList) && (
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-500">
                    {currentMenu === MenuItem.PaymentCompletedList ? '项目回款比例' : '客户经理'}
                  </label>
                  <input
                    type="text"
                    value={custManagerFilter}
                    onChange={e => setCustManagerFilter(e.target.value)}
                    placeholder="请输入"
                    className="text-xs border border-slate-200 focus:border-blue-500 rounded-lg py-2.5 px-3 outline-none text-slate-700 bg-slate-50/50 h-[38px]"
                    style={{ width: '120px' }}
                  />
                </div>
              )}

              {/* 6. 签单人 (Only for ProjList) */}
              {(currentMenu === MenuItem.ProjList || currentMenu === MenuItem.PaymentPendingList || currentMenu === MenuItem.PaymentCompletedList || currentMenu === MenuItem.InvoiceCompletedList) && (
                <>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-slate-500">签单人</label>
                    <input
                      type="text"
                      value={signerFilter}
                      onChange={e => setSignerFilter(e.target.value)}
                      placeholder="请输入"
                      className="text-xs border border-slate-200 focus:border-blue-500 rounded-lg py-2.5 px-3 outline-none text-slate-700 bg-slate-50/50 h-[38px]"
                      style={{ width: '120px' }}
                    />
                  </div>

                  {/* 7. 时间周期 / 有待开发票 (隐藏于 InvoiceCompletedList) */}
                  {currentMenu !== MenuItem.InvoiceCompletedList && (
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold text-slate-500">
                        {(currentMenu === MenuItem.PaymentPendingList || currentMenu === MenuItem.PaymentCompletedList) ? '有待开发票' : '时间周期'}
                      </label>
                      <select
                        value={projTypeFilter}
                        onChange={e => setProjTypeFilter(e.target.value)}
                        className="text-xs border border-slate-200 focus:border-blue-500 rounded-lg py-2.5 px-3 outline-none text-slate-700 bg-slate-50/50 cursor-pointer h-[38px]"
                        style={{ width: '120px' }}
                      >
                        {(currentMenu === MenuItem.PaymentPendingList || currentMenu === MenuItem.PaymentCompletedList) ? (
                          <>
                            <option value="all">全部</option>
                            <option value="yes">是</option>
                            <option value="no">否</option>
                          </>
                        ) : (
                          <>
                            <option value="all">全部</option>
                            <option value="单次项目">单次项目</option>
                            <option value="周期项目">周期项目</option>
                          </>
                        )}
                      </select>
                    </div>
                  )}
                </>
              )}



            </div>

            {/* Second Row (第二行): Checkboxes (Left) + Search Actions (Right) */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              {/* Left Part: Checkboxes */}
              {(currentMenu === MenuItem.ProjList || currentMenu === MenuItem.PaymentPendingList || currentMenu === MenuItem.PaymentCompletedList || currentMenu === MenuItem.InvoiceCompletedList) ? (
                <div className="flex flex-wrap items-center gap-6">
                  {/* 1. 有待回款 */}
                  {currentMenu === MenuItem.ProjList && (
                    <label className="flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={hasPendingCollection}
                        onChange={e => setHasPendingCollection(e.target.checked)}
                        className="w-4 h-4 rounded border border-red-500 checked:bg-red-600 checked:border-red-600 text-red-600 focus:ring-red-500 cursor-pointer"
                      />
                      <span className="text-xs font-bold text-red-600">有待回款</span>
                    </label>
                  )}

                  {/* 2. 有待开发票 */}
                  {currentMenu === MenuItem.ProjList && (
                    <label className="flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={hasPendingInvoice}
                        onChange={e => setHasPendingInvoice(e.target.checked)}
                        className="w-4 h-4 rounded border-slate-300 text-slate-800 focus:ring-slate-500 cursor-pointer"
                      />
                      <span className="text-xs font-bold text-slate-900">有待开发票</span>
                    </label>
                  )}

                  {/* 3. 未归档 */}
                  {currentMenu !== MenuItem.PaymentCompletedList && currentMenu !== MenuItem.InvoiceCompletedList && (
                    <label className="flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={notArchived}
                        onChange={e => setNotArchived(e.target.checked)}
                        className="w-4 h-4 rounded border-slate-300 text-slate-800 focus:ring-slate-500 cursor-pointer"
                      />
                      <span className="text-xs font-bold text-slate-900">未归档</span>
                    </label>
                  )}

                  {/* 4. TS项目 */}
                  <label className="flex items-center gap-1.5 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={isTSProjectFilter}
                      onChange={e => setIsTSProjectFilter(e.target.checked)}
                      className="w-4 h-4 rounded border-2 border-blue-500 text-blue-600 focus:ring-blue-500 cursor-pointer"
                    />
                    <span className="inline-flex px-1.5 py-0.5 bg-blue-600 text-white rounded text-[10px] font-extrabold select-none">
                      TS项目
                    </span>
                  </label>

                  {/* 5. MG项目 */}
                  <label className="flex items-center gap-1.5 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={isMGProjectFilter}
                      onChange={e => setIsMGProjectFilter(e.target.checked)}
                      className="w-4 h-4 rounded border-2 border-blue-500 text-blue-600 focus:ring-blue-500 cursor-pointer"
                    />
                    <span className="inline-flex px-1.5 py-0.5 bg-red-600 text-white rounded text-[10px] font-extrabold select-none">
                      MG项目
                    </span>
                  </label>

                  {/* 5.1 仅显示有待回款的项目 */}
                  {currentMenu === MenuItem.InvoiceCompletedList && (
                    <label className="flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={hasPendingCollection}
                        onChange={e => setHasPendingCollection(e.target.checked)}
                        className="w-4 h-4 rounded border-2 border-blue-500 text-blue-600 focus:ring-blue-500 cursor-pointer"
                      />
                      <span className="text-xs font-bold text-[#1e376b]">仅显示有待回款的项目</span>
                    </label>
                  )}

                  {/* 5.2 已超期未回款项目 */}
                  {currentMenu === MenuItem.InvoiceCompletedList && (
                    <label className="flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={isOverdueCollectionFilter}
                        onChange={e => setIsOverdueCollectionFilter(e.target.checked)}
                        className="w-4 h-4 rounded border-2 border-blue-500 text-blue-600 focus:ring-blue-500 cursor-pointer"
                      />
                      <span className="text-xs font-bold text-[#1e376b]">已超期未回款项目</span>
                    </label>
                  )}

                  {/* 6. 有外采项目 */}
                  {currentMenu !== MenuItem.PaymentCompletedList && currentMenu !== MenuItem.InvoiceCompletedList && (
                    <label className="flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={hasOutsourceFilter}
                        onChange={e => setHasOutsourceFilter(e.target.checked)}
                        className="w-4 h-4 rounded border-2 border-blue-500 text-blue-600 focus:ring-blue-500 cursor-pointer"
                      />
                      <span className="text-xs font-bold text-slate-900">有外采项目</span>
                    </label>
                  )}
                </div>
              ) : (
                <div className="flex flex-wrap items-center gap-6" />
              )}

              {/* Right Part: Search/Reset buttons */}
              <div className="flex items-center gap-3 shrink-0">
                <button
                  onClick={handleReset}
                  className="px-4 py-2 text-xs font-semibold text-slate-500 hover:text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer transition-colors flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>重置条件</span>
                </button>
                <button
                  onClick={handleSearch}
                  className="px-5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg cursor-pointer transition-colors flex items-center gap-1.5 shadow-sm"
                >
                  <Search className="w-3.5 h-3.5" />
                  <span>查询</span>
                </button>
              </div>
            </div>

            {/* Third Row (第三行): Statistics Section (Align Left) */}
            {currentMenu !== MenuItem.InvoiceCompletedList && (
              <div className="pt-3 border-t border-slate-100 mt-2 flex justify-start">
                {/* Statistics Cards */}
                <div className="flex flex-wrap gap-3">
                  <div className="flex flex-col justify-between p-2 rounded-lg shadow-sm" style={{ width: '150px', backgroundColor: '#f8fafc', borderStyle: 'none' }}>
                    <span className="text-[11px] font-semibold text-slate-500 text-center">
                      {(currentMenu === MenuItem.PaymentCompletedList || currentMenu === MenuItem.InvoiceCompletedList) ? '回款笔数' : currentMenu === MenuItem.ProjPendingList ? '待签约项目数' : currentMenu === MenuItem.PaymentPendingList ? '回款进度' : '项目数'}
                    </span>
                    <span className="text-base font-bold text-slate-800 font-mono text-center mt-0.5" style={{ fontSize: '22px', fontFamily: 'Arial', color: '#747669', textAlign: 'center' }}>
                      {(currentMenu === MenuItem.PaymentCompletedList || currentMenu === MenuItem.InvoiceCompletedList) ? projectStats.count : currentMenu === MenuItem.PaymentPendingList ? '0' : projectStats.count}
                    </span>
                  </div>
                  <div className="flex flex-col justify-between p-2 rounded-lg shadow-sm" style={{ width: '240px', backgroundColor: '#F8F8F8', borderStyle: 'none' }}>
                    <span className="text-[11px] font-semibold text-slate-500 text-center">
                      {(currentMenu === MenuItem.PaymentCompletedList || currentMenu === MenuItem.InvoiceCompletedList) ? '回款总金额' : currentMenu === MenuItem.ProjPendingList ? '待签约金额' : '项目金额合计'}
                    </span>
                    <span className="text-base font-bold text-slate-950 font-mono text-center mt-0.5">{formatCustomYuan(projectStats.totalBudget)}</span>
                    {projectStats.totalOutsource > 0 && currentMenu !== MenuItem.PaymentPendingList && currentMenu !== MenuItem.PaymentCompletedList && currentMenu !== MenuItem.InvoiceCompletedList && (
                      <span className="text-[10px] font-mono text-slate-400 text-center mt-0.5">
                        (外采: {projectStats.totalOutsource.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}元)
                      </span>
                    )}
                  </div>
                  {currentMenu !== MenuItem.ProjPendingList && currentMenu !== MenuItem.PaymentCompletedList && currentMenu !== MenuItem.InvoiceCompletedList && (
                    <>
                      <div className="flex flex-col justify-between p-2 rounded-lg shadow-sm" style={{ width: '240px', backgroundColor: '#F8F8F8', borderStyle: 'none' }}>
                        <span className="text-[11px] font-semibold text-slate-500 text-center">待回款金额合计</span>
                        <span className="text-base font-bold text-red-600 font-mono text-center mt-0.5">{formatCustomYuan(projectStats.totalCollection)}</span>
                        {(currentMenu === MenuItem.PaymentPendingList || currentMenu === MenuItem.PaymentCompletedList || currentMenu === MenuItem.InvoiceCompletedList) && projectStats.totalOutsource > 0 && (
                          <span className="text-[10px] font-mono text-slate-400 text-center mt-0.5">
                            (已超期未回: {projectStats.totalOutsource.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}元)
                          </span>
                        )}
                      </div>
                      <div className="flex flex-col justify-between p-2 rounded-lg shadow-sm" style={{ width: '240px', backgroundColor: '#F8F8F8', borderStyle: 'none' }}>
                        <span className="text-[11px] font-semibold text-slate-500 text-center">待开发票金额</span>
                        <span className="text-base font-bold text-blue-600 font-mono text-center mt-0.5">{formatCustomYuan(projectStats.totalInvoice)}</span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.01)] flex flex-col gap-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              
              {/* Input 1: 统计区域 */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-500">统计区域 / 负责人</label>
                <input
                  type="text"
                  value={regionFilter}
                  onChange={e => setRegionFilter(e.target.value)}
                  placeholder="请输入区域或经办人（如：四川、白虎）"
                  className="w-full text-xs border border-slate-200 focus:border-blue-500 rounded-lg py-2.5 px-3 outline-none text-slate-700 bg-slate-50/50"
                />
              </div>

              {/* Input 2: 目标单位/名称 */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-500">客户单位 / 内容检索</label>
                <input
                  type="text"
                  value={clientFilter}
                  onChange={e => setClientFilter(e.target.value)}
                  placeholder="请输入单位或项目全称关键词"
                  className="w-full text-xs border border-slate-200 focus:border-blue-500 rounded-lg py-2.5 px-3 outline-none text-slate-700 bg-slate-50/50"
                />
              </div>

              {/* Input 3: 分类过滤 */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-500">分类检索</label>
                <select
                  value={statusFilter}
                  onChange={e => setStatusFilter(e.target.value)}
                  className="w-full text-xs border border-slate-200 focus:border-blue-500 rounded-lg py-2.5 px-3 outline-none text-slate-700 bg-slate-50/50 cursor-pointer h-[38px]"
                >
                  <option value="all">全量状态 / 所有指标</option>
                  <option value="进行中">履约进行中</option>
                  <option value="已交付">归档/已交付</option>
                  <option value="正常">正常模式</option>
                </select>
              </div>

            </div>

            {/* Search Actions row */}
            <div className="flex justify-end items-center gap-3 border-t border-slate-100 pt-3">
              <button
                onClick={handleReset}
                className="px-4 py-2 text-xs font-semibold text-slate-500 hover:text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer transition-colors flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>重置条件</span>
              </button>
              <button
                onClick={handleSearch}
                className="px-5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg cursor-pointer transition-colors flex items-center gap-1.5 shadow-sm"
              >
                <Search className="w-3.5 h-3.5" />
                <span>查询</span>
              </button>
            </div>
          </div>
        )}

        {/* Data Table Area */}
        <div className="bg-white rounded-xl border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.01)] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full table-auto text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/70 border-b border-slate-100">
                  {activeConfig.headers.map((header, idx) => {
                    const isRightAlign = (currentMenu === MenuItem.ProjList || currentMenu === MenuItem.ProjPendingList || currentMenu === MenuItem.PaymentPendingList || currentMenu === MenuItem.PaymentCompletedList || currentMenu === MenuItem.InvoiceCompletedList) && (header === '项目金额' || header === '外采金额' || header === '待回款金额' || header === '待开发票金额' || header === '已回款总金额和比例' || header === '已回款总金额' || header === '回款进度');
                    const isCenterAlign = (currentMenu === MenuItem.PaymentPendingList || currentMenu === MenuItem.PaymentCompletedList || currentMenu === MenuItem.InvoiceCompletedList) && (header === '已回款比例');
                    const isSortable = (currentMenu === MenuItem.ProjList || currentMenu === MenuItem.ProjPendingList || currentMenu === MenuItem.PaymentPendingList || currentMenu === MenuItem.PaymentCompletedList || currentMenu === MenuItem.InvoiceCompletedList) && (header === '开始、结束日期' || header === '结束日期');
                    return (
                      <th 
                        key={idx} 
                        onClick={() => {
                          if (isSortable) {
                            setSortByDaysRemaining(prev => {
                              if (prev === null) return 'asc';
                              if (prev === 'asc') return 'desc';
                              return null;
                            });
                          }
                        }}
                        className={`${(currentMenu === MenuItem.ProjList || currentMenu === MenuItem.ProjPendingList || currentMenu === MenuItem.PaymentPendingList || currentMenu === MenuItem.PaymentCompletedList || currentMenu === MenuItem.InvoiceCompletedList) ? 'px-3.5 py-3' : 'px-6 py-3'} text-slate-400 text-xs font-extrabold uppercase tracking-wider ${isRightAlign ? 'text-right' : isCenterAlign ? 'text-center' : 'text-left'} ${isSortable ? 'cursor-pointer hover:text-blue-600 transition-colors select-none' : ''}`}
                      >
                        <div className={`flex items-center gap-1 ${isRightAlign ? 'justify-end' : isCenterAlign ? 'justify-center' : 'justify-start'}`}>
                          <span>{header}</span>
                          {isSortable && (
                            <span className="inline-flex flex-col text-[8px] leading-[1] ml-1 shrink-0 select-none">
                              <span className={sortByDaysRemaining === 'asc' ? 'text-blue-600 font-black' : 'opacity-40'}>▲</span>
                              <span className={sortByDaysRemaining === 'desc' ? 'text-blue-600 font-black' : 'opacity-40'}>▼</span>
                            </span>
                          )}
                        </div>
                      </th>
                    );
                  })}
                  {currentMenu !== MenuItem.InvoiceCompletedList && (
                    <th className={`${(currentMenu === MenuItem.ProjList || currentMenu === MenuItem.ProjPendingList || currentMenu === MenuItem.PaymentPendingList || currentMenu === MenuItem.PaymentCompletedList || currentMenu === MenuItem.InvoiceCompletedList) ? 'px-3.5 py-3 font-extrabold' : 'px-6 py-3'} text-slate-400 text-xs font-extrabold text-right`}>操作</th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {paginatedRecords.length > 0 ? (
                  paginatedRecords.map((item, index) => (
                    <tr key={index} className="hover:bg-slate-50/50 transition-colors">
                      {activeConfig.renderRow(item)}
                      {currentMenu !== MenuItem.InvoiceCompletedList && (
                        <td className={`${(currentMenu === MenuItem.ProjList || currentMenu === MenuItem.ProjPendingList || currentMenu === MenuItem.PaymentPendingList || currentMenu === MenuItem.PaymentCompletedList || currentMenu === MenuItem.InvoiceCompletedList) ? 'px-3.5 py-3' : 'px-6 py-4'} text-xs font-bold text-right`}>
                          <button
                            onClick={() => {
                              setDetailModalItem(item);
                              setActiveMainTab('project_info');
                              setActiveSubTab('project_overview');
                            }}
                            className="text-blue-600 hover:text-blue-800 inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>{(currentMenu === MenuItem.PaymentCompletedList || currentMenu === MenuItem.InvoiceCompletedList) ? '查看回款详情' : '查看详情'}</span>
                          </button>
                        </td>
                      )}
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={currentMenu === MenuItem.InvoiceCompletedList ? activeConfig.headers.length : activeConfig.headers.length + 1} className="px-6 py-10 text-center text-xs text-slate-400 font-bold">
                      暂无在该过滤条件下匹配的信息台账
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Table Pagination Bar exactly matching design style */}
          <div className="bg-slate-50/50 border-t border-slate-100 px-6 py-4 flex items-center justify-between text-xs text-slate-500 font-bold">
            <div className="flex items-center gap-2">
              <span>共 {filteredRecords.length} 项记录</span>
              <span className="text-slate-300">|</span>
              <div className="flex items-center gap-1.5">
                <span>每页显示</span>
                <select
                  value={pageSize}
                  onChange={e => {
                    setPageSize(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                  className="border border-slate-200 bg-white rounded px-2 py-1 text-xs outline-none cursor-pointer"
                >
                  <option value={5}>5 条</option>
                  <option value={10}>10 条</option>
                  <option value={20}>20 条</option>
                  <option value={50}>50 条</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span>第 {currentPage} / {totalPages} 页</span>
              <div className="flex items-center border border-slate-200 bg-white rounded-lg overflow-hidden shadow-xs">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(prev => prev - 1)}
                  className="px-2.5 py-1.5 hover:bg-slate-100 disabled:opacity-40 disabled:hover:bg-transparent text-slate-600 transition-colors"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <div className="border-l border-r border-slate-100 px-3 flex items-center text-slate-700 select-none">
                  {currentPage}
                </div>
                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(prev => prev + 1)}
                  className="px-2.5 py-1.5 hover:bg-slate-100 disabled:opacity-40 disabled:hover:bg-transparent text-slate-600 transition-colors"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
          </>
        )}

        {/* Dynamic Detail Modal to make the system live and fully interactive */}
        {detailModalItem && (
          (currentMenu === MenuItem.PaymentCompletedList || currentMenu === MenuItem.InvoiceCompletedList) ? (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
              <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden border border-slate-100 animate-in zoom-in-95 duration-150">
                {/* Modal Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/80">
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 bg-blue-50 text-blue-600 rounded-lg">
                      <Coins className="w-4 h-4" />
                    </span>
                    <span className="text-sm font-extrabold text-blue-600">回款详情</span>
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-400">
                    回款ID: {detailModalItem.paymentId || (detailModalItem.id === 'PRJ20260401' ? '847479595' : detailModalItem.id === 'PRJ20260312' ? '847479596' : detailModalItem.id === 'PRJ20260210' ? '847479597' : '847479598')}
                  </span>
                </div>

                {/* Modal Body */}
                <div className="p-6 flex flex-col gap-5 text-left text-xs">
                  {/* Project Name & ID */}
                  <div className="flex flex-col gap-1 pb-3 border-b border-slate-100">
                    <span className="text-[10px] font-bold text-blue-600 tracking-wider uppercase">项目名称</span>
                    <div className="text-[13px] font-extrabold text-slate-800 leading-snug">{detailModalItem.name}</div>
                    
                    <div className="mt-2 flex items-center gap-4">
                      <div className="flex flex-col gap-0.5">
                        <span className="text-[10px] font-bold text-slate-400">项目ID</span>
                        <span className="font-mono text-slate-800 font-bold">{detailModalItem.id}</span>
                      </div>
                      <div className="w-px h-5 bg-slate-200"></div>
                      <div className="flex flex-col gap-0.5">
                        <span className="text-[10px] font-bold text-slate-400">回款统计月份</span>
                        <span className="font-mono text-slate-800 font-bold">{detailModalItem.date ? detailModalItem.date.substring(0, 7) : '2026-06'}</span>
                      </div>
                      <div className="w-px h-5 bg-slate-200"></div>
                      <div className="flex flex-col gap-0.5">
                        <span className="text-[10px] font-bold text-slate-400">录入人</span>
                        <span className="font-extrabold text-slate-800">{getFinancePersonName(detailModalItem)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Grid Fields */}
                  <div className="grid grid-cols-2 gap-x-6 gap-y-4 text-slate-600">
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-bold text-slate-400">回款人</span>
                      <span className="font-extrabold text-slate-800 text-xs bg-slate-50 px-2 py-1 rounded w-fit">{getFinancePersonName(detailModalItem)}</span>
                    </div>

                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-bold text-slate-400">客户名称</span>
                      <span className="font-extrabold text-[#1e376b] text-xs truncate" title={detailModalItem.client}>{detailModalItem.shortName || detailModalItem.client}</span>
                    </div>

                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-bold text-slate-400">对方银行账户名称</span>
                      <span className="font-extrabold text-slate-800 text-xs">{detailModalItem.bankName || (detailModalItem.id === 'PRJ20260401' ? '中国工商银行成都高新支行' : detailModalItem.id === 'PRJ20260312' ? '中国建设银行太原迎泽支行' : '中国农业银行邯郸丛台支行')}</span>
                    </div>

                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-bold text-slate-400">对方账户</span>
                      <span className="font-mono font-semibold text-slate-800 text-xs">{detailModalItem.bankAccount || (detailModalItem.id === 'PRJ20260401' ? '622202888888384920' : detailModalItem.id === 'PRJ20260312' ? '621700888888918239' : '622848888888109283')}</span>
                    </div>

                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-bold text-slate-400">回款金额</span>
                      <span className="font-mono font-black text-blue-600 text-sm bg-blue-50 px-2.5 py-1 rounded w-fit">
                        {(() => {
                          const budget = detailModalItem.budget || 0;
                          const pending = detailModalItem.pendingCollection || 0;
                          return `¥${(budget - pending).toLocaleString('zh-CN', { minimumFractionDigits: 2 })}元`;
                        })()}
                      </span>
                    </div>

                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-bold text-slate-400">回款日期</span>
                      <span className="font-mono font-bold text-slate-800 text-xs bg-slate-50 px-2 py-1 rounded w-fit">{detailModalItem.endDate || '-'}</span>
                    </div>

                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-bold text-slate-400">我方回款银行</span>
                      <span className="font-extrabold text-slate-800">{detailModalItem.ourBank || '招商银行股份有限公司成都高新支行'}</span>
                    </div>

                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-bold text-slate-400">我方回款账号</span>
                      <span className="font-mono font-semibold text-slate-700">{detailModalItem.ourAccount || '511909288888883391'}</span>
                    </div>
                  </div>

                  {/* Remarks */}
                  <div className="border-t border-slate-100 pt-3 flex flex-col gap-1">
                    <span className="text-[10px] font-bold text-slate-400">回款备注</span>
                    <p className="bg-slate-50 p-3 rounded-lg border border-slate-100 text-slate-600 font-medium leading-relaxed font-sans">
                      {detailModalItem.bankRemark || detailModalItem.intro || '由财务人员手动提报入库的阶段性回款台账。'}
                    </p>
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="flex items-center justify-end px-6 py-4 bg-slate-50/50 border-t border-slate-100">
                  <button
                    onClick={() => setDetailModalItem(null)}
                    className="px-6 py-2 border border-blue-600 text-blue-600 hover:bg-blue-50 font-bold rounded-lg cursor-pointer transition-colors text-xs"
                  >
                    关闭
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
              <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden border border-slate-200 animate-in zoom-in-95 duration-150 flex flex-col max-h-[90vh]">
                {/* Modal Premium Header */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/80 gap-3">
                  <div className="flex items-center gap-2.5 text-left">
                    <span className="p-1.5 bg-blue-50 text-blue-600 rounded-lg shrink-0">
                      {activeConfig.icon}
                    </span>
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">客户名称</span>
                      <h3 className="text-sm font-extrabold text-slate-900 leading-snug">
                        {detailModalItem.shortName || detailModalItem.client || '暂无'}
                      </h3>
                    </div>
                  </div>
                  <div className="text-left sm:text-right shrink-0">
                    <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">客户唯一ID</span>
                    <span className="font-mono text-xs font-black text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-100 inline-block mt-0.5">
                      {detailModalItem.id ? detailModalItem.id.replace('PRJ', 'KH') : 'KH20260401'}
                    </span>
                  </div>
                </div>

                {/* Primary Tabs Navigation Bar */}
                <div className="bg-white border-b border-slate-100 px-6 flex items-center gap-1.5 overflow-x-auto scrollbar-none shrink-0 select-none">
                  {[
                    { id: 'basic_info', label: '概况' },
                    { id: 'project_info', label: '项目' },
                    { id: 'contacts', label: '联系人' },
                    { id: 'visits', label: '拜访' },
                    { id: 'accounts', label: '账号' },
                    { id: 'wechat', label: '微信建联' },
                    { id: 'expenditure', label: '支出' },
                    { id: 'services', label: '服务' },
                    { id: 'system', label: '系统' },
                    { id: 'fast_do', label: 'FastDo' }
                  ].map(tab => {
                    const isActive = activeMainTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => {
                          setActiveMainTab(tab.id);
                          if (tab.id === 'project_info') {
                            setActiveSubTab('project_overview');
                          }
                        }}
                        className={`px-4 py-3 text-xs font-extrabold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                          isActive 
                            ? 'border-blue-600 text-blue-600' 
                            : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-200'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                {/* Sub-tabs Navigation (Only active when "项目情况" is selected) */}
                {activeMainTab === 'project_info' && (
                  <div className="bg-slate-50/50 border-b border-slate-100 px-6 py-2.5 flex items-center gap-2 overflow-x-auto scrollbar-none shrink-0 select-none">
                    {[
                      { id: 'project_overview', label: '项目概况' },
                      { id: 'project_contract', label: '合同' },
                      { id: 'project_invoice', label: '发票' },
                      { id: 'project_collection', label: '回款' },
                      { id: 'project_purchase', label: '采购' }
                    ].map(subTab => {
                      const isActive = activeSubTab === subTab.id;
                      return (
                        <button
                          key={subTab.id}
                          onClick={() => setActiveSubTab(subTab.id)}
                          className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                            isActive 
                              ? 'bg-blue-600 text-white shadow-sm' 
                              : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          {subTab.label}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Scrollable Modal Body Content */}
                <div className="p-6 flex-1 overflow-y-auto text-left text-xs">
                  {/* Render content based on activeMainTab and activeSubTab */}
                  
                  {activeMainTab === 'project_info' && activeSubTab === 'project_overview' && (
                    <div className="space-y-6">
                      <div className="bg-blue-50/50 border border-blue-100/40 p-4 rounded-xl flex gap-3">
                        <Activity className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold text-blue-900 block text-xs">项目描述与纪要</span>
                          <p className="text-slate-600 leading-relaxed mt-1 font-medium">{detailModalItem.intro || '提供康奈Konne.cn platform二期高可用加固与安全审计边界服务。'}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 pt-2">
                        <div className="flex flex-col gap-1 pb-3 border-b border-slate-100">
                          <span className="text-slate-400 font-bold">项目ID</span>
                          <span className="font-mono font-black text-slate-800 text-sm">{detailModalItem.id}</span>
                        </div>
                        <div className="flex flex-col gap-1 pb-3 border-b border-slate-100">
                          <span className="text-slate-400 font-bold">项目名称</span>
                          <span className="font-extrabold text-slate-900 text-sm">{detailModalItem.name}</span>
                        </div>
                        <div className="flex flex-col gap-1 pb-3 border-b border-slate-100">
                          <span className="text-slate-400 font-bold">项目金额</span>
                          <span className="font-mono font-black text-slate-900 text-sm">
                            ¥{(detailModalItem.budget || detailModalItem.value || 0).toLocaleString('zh-CN')}元
                          </span>
                        </div>
                        <div className="flex flex-col gap-1 pb-3 border-b border-slate-100">
                          <span className="text-slate-400 font-bold">待回款总金额</span>
                          <span className="font-mono font-black text-rose-600 text-sm">
                            ¥{(detailModalItem.pendingCollection || 0).toLocaleString('zh-CN')}元
                          </span>
                        </div>
                        <div className="flex flex-col gap-1 pb-3 border-b border-slate-100">
                          <span className="text-slate-400 font-bold">项目开始时间</span>
                          <span className="font-mono font-extrabold text-slate-800 text-sm">{detailModalItem.startDate || detailModalItem.date || '2026-06-01'}</span>
                        </div>
                        <div className="flex flex-col gap-1 pb-3 border-b border-slate-100">
                          <span className="text-slate-400 font-bold">项目结束时间</span>
                          <span className="font-mono font-extrabold text-slate-800 text-sm">{detailModalItem.endDate || '2027-01-03'}</span>
                        </div>
                        <div className="flex flex-col gap-1 pb-3 border-b border-slate-100 md:col-span-2">
                          <span className="text-slate-400 font-bold">签单人</span>
                          <div className="mt-1">
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-blue-50 text-blue-700 font-extrabold text-xs border border-blue-200">
                              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse"></span>
                              {detailModalItem.manager || '朱雀'}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeMainTab === 'project_info' && activeSubTab === 'project_contract' && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="font-extrabold text-slate-800 text-sm">合同管理台账</span>
                        <span className="text-xs font-bold text-blue-600">关联份数：{detailModalItem.contractCount || 1}份</span>
                      </div>
                      <div className="border border-slate-150 rounded-xl overflow-hidden bg-slate-50/50">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="bg-slate-100 text-slate-600 font-bold">
                              <th className="p-3">合同编号</th>
                              <th className="p-3">合同名称</th>
                              <th className="p-3 text-right">金额</th>
                              <th className="p-3 text-center">状态</th>
                              <th className="p-3">签署日期</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-150 bg-white">
                            <tr>
                              <td className="p-3 font-mono font-bold text-slate-700">HT20260401-01</td>
                              <td className="p-3 font-extrabold text-slate-800">{detailModalItem.shortName || '客户'}技术支撑一期开发合同</td>
                              <td className="p-3 text-right font-mono font-black text-slate-900">¥{((detailModalItem.budget || 100000) * 0.6).toLocaleString()}元</td>
                              <td className="p-3 text-center">
                                <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded text-[10px] font-bold">生效中</span>
                              </td>
                              <td className="p-3 font-mono text-slate-500">2026-06-05</td>
                            </tr>
                            {detailModalItem.contractCount > 1 && (
                              <tr>
                                <td className="p-3 font-mono font-bold text-slate-700">HT20260401-02</td>
                                <td className="p-3 font-extrabold text-slate-800">{detailModalItem.shortName || '客户'}追加运维边界测试备忘录</td>
                                <td className="p-3 text-right font-mono font-black text-slate-900">¥{((detailModalItem.budget || 100000) * 0.4).toLocaleString()}元</td>
                                <td className="p-3 text-center">
                                  <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded text-[10px] font-bold">已归档</span>
                                </td>
                                <td className="p-3 font-mono text-slate-500">2026-06-12</td>
                              </tr>
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {activeMainTab === 'project_info' && activeSubTab === 'project_invoice' && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="font-extrabold text-slate-800 text-sm">发票申请及开具历史</span>
                        <span className="text-xs font-bold text-amber-600">待开金额：¥{(detailModalItem.pendingInvoice || 0).toLocaleString()}元</span>
                      </div>
                      <div className="border border-slate-150 rounded-xl overflow-hidden bg-slate-50/50">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="bg-slate-100 text-slate-600 font-bold">
                              <th className="p-3">发票代码</th>
                              <th className="p-3">发票类型</th>
                              <th className="p-3 text-right">开票金额</th>
                              <th className="p-3 text-center">状态</th>
                              <th className="p-3">开票时间</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-150 bg-white">
                            <tr>
                              <td className="p-3 font-mono font-bold text-slate-700">FP-948574928</td>
                              <td className="p-3 font-bold text-slate-800">增值税专用发票 (13%税率)</td>
                              <td className="p-3 text-right font-mono font-black text-slate-900">¥{((detailModalItem.budget || 100000) * 0.5).toLocaleString()}元</td>
                              <td className="p-3 text-center">
                                <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded text-[10px] font-bold">已开具并送达</span>
                              </td>
                              <td className="p-3 font-mono text-slate-500">2026-06-18</td>
                            </tr>
                            <tr>
                              <td className="p-3 font-mono font-bold text-slate-700">FP-948574929</td>
                              <td className="p-3 font-bold text-slate-800">增值税专用发票 (13%税率)</td>
                              <td className="p-3 text-right font-mono font-black text-slate-900">¥{((detailModalItem.budget || 100000) * 0.2).toLocaleString()}元</td>
                              <td className="p-3 text-center">
                                <span className="px-2 py-0.5 bg-blue-50 text-blue-700 border border-blue-200 rounded text-[10px] font-bold">处理中</span>
                              </td>
                              <td className="p-3 font-mono text-slate-500">2026-06-25</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {activeMainTab === 'project_info' && activeSubTab === 'project_collection' && (
                    <div className="space-y-4">
                      <span className="font-extrabold text-slate-800 text-sm block">收款进度与各期收款节点</span>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="border border-slate-150 p-4 rounded-xl bg-slate-50 text-left">
                          <span className="text-[10px] font-bold text-emerald-600 uppercase">第 1 期 (启动款)</span>
                          <div className="text-lg font-black text-slate-900 font-mono mt-1">¥{((detailModalItem.budget || 100000) * 0.3).toLocaleString()}元</div>
                          <div className="mt-3 flex items-center justify-between text-[11px]">
                            <span className="text-slate-400">应收时间: 2026-06-10</span>
                            <span className="text-emerald-700 font-extrabold bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">已收讫</span>
                          </div>
                        </div>
                        <div className="border border-slate-150 p-4 rounded-xl bg-slate-50 text-left">
                          <span className="text-[10px] font-bold text-blue-600 uppercase">第 2 期 (阶段交付款)</span>
                          <div className="text-lg font-black text-slate-900 font-mono mt-1">¥{((detailModalItem.budget || 100000) * 0.3).toLocaleString()}元</div>
                          <div className="mt-3 flex items-center justify-between text-[11px]">
                            <span className="text-slate-400">应收时间: 2026-09-15</span>
                            <span className="text-blue-700 font-extrabold bg-blue-50 px-1.5 py-0.5 rounded border border-blue-200">进行中</span>
                          </div>
                        </div>
                        <div className="border border-slate-150 p-4 rounded-xl bg-slate-50 text-left">
                          <span className="text-[10px] font-bold text-amber-600 uppercase">第 3 期 (尾款/验收款)</span>
                          <div className="text-lg font-black text-slate-900 font-mono mt-1">¥{((detailModalItem.budget || 100000) * 0.4).toLocaleString()}元</div>
                          <div className="mt-3 flex items-center justify-between text-[11px]">
                            <span className="text-slate-400">应收时间: 2026-12-31</span>
                            <span className="text-amber-700 font-extrabold bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200">待收</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeMainTab === 'project_info' && activeSubTab === 'project_purchase' && (
                    <div className="space-y-4">
                      <span className="font-extrabold text-slate-800 text-sm block">项目外采与技术采购核算</span>
                      <div className="border border-slate-150 p-4 rounded-xl bg-slate-50 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-left">
                        <div>
                          <span className="text-slate-400 font-bold block">拟支付外采预算总额</span>
                          <span className="text-xl font-mono font-black text-indigo-700 block mt-1">
                            ¥{(detailModalItem.outsourceAmount || 0).toLocaleString('zh-CN')}元
                          </span>
                        </div>
                        <div className="flex flex-col gap-1 md:text-right">
                          <span className="text-slate-400 font-bold block">拟采购主要方向</span>
                          <span className="font-extrabold text-slate-800 text-xs bg-white px-3 py-1 rounded border border-slate-200 inline-block w-fit md:ml-auto">
                            网络服务器加固与负载均衡测试服务
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeMainTab === 'basic_info' && (
                    <div className="space-y-6">
                      <span className="font-extrabold text-slate-800 text-sm block border-b border-slate-100 pb-2">客户基础情况档案</span>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                        <div className="bg-slate-50 p-4 rounded-xl">
                          <span className="text-slate-400 font-bold block mb-1">行业版图及客户分级</span>
                          <span className="font-extrabold text-slate-800 text-xs block">智慧政务及公安业务 / 核心级大客户</span>
                        </div>
                        <div className="bg-slate-50 p-4 rounded-xl">
                          <span className="text-slate-400 font-bold block mb-1">地理行政区域归属</span>
                          <span className="font-extrabold text-slate-800 text-xs block">{detailModalItem.region || '四川省/成都'}</span>
                        </div>
                        <div className="bg-slate-50 p-4 rounded-xl">
                          <span className="text-slate-400 font-bold block mb-1">康奈专属统计单元</span>
                          <span className="font-extrabold text-indigo-700 text-xs block">{detailModalItem.statUnit || '川客核心单元'}</span>
                        </div>
                        <div className="bg-slate-50 p-4 rounded-xl">
                          <span className="text-slate-400 font-bold block mb-1">直管客户经理</span>
                          <span className="font-extrabold text-slate-800 text-xs block">{detailModalItem.customerManager || detailModalItem.manager || '朱雀'}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeMainTab === 'accounts' && (
                    <div className="space-y-6">
                      <span className="font-extrabold text-slate-800 text-sm block border-b border-slate-100 pb-2">客户银行账号与发票基础信息</span>
                      <div className="bg-slate-50 p-4 rounded-xl space-y-3 text-left">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <span className="text-slate-400 font-bold block mb-1">对方银行账户名称</span>
                            <span className="font-extrabold text-slate-800 text-xs block">中国工商银行成都高新区分局</span>
                          </div>
                          <div>
                            <span className="text-slate-400 font-bold block mb-1">开户支行</span>
                            <span className="font-extrabold text-slate-800 text-xs block">中国工商银行成都高新支行</span>
                          </div>
                          <div>
                            <span className="text-slate-400 font-bold block mb-1">银行卡号/结算账户</span>
                            <span className="font-mono font-extrabold text-slate-800 text-xs block">622202888888384920</span>
                          </div>
                          <div>
                            <span className="text-slate-400 font-bold block mb-1">客户纳税人识别号 (信用代码)</span>
                            <span className="font-mono font-extrabold text-slate-800 text-xs block">91510100MA6XXXXXXY</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeMainTab === 'visits' && (
                    <div className="space-y-4 text-left">
                      <span className="font-extrabold text-slate-800 text-sm block">客户定期履职拜访记录</span>
                      <div className="border border-slate-200 rounded-xl p-4 space-y-3 bg-slate-50/50">
                        <div className="flex items-center justify-between text-[11px] font-bold text-slate-400">
                          <span>拜访人：{detailModalItem.manager || '朱雀'}</span>
                          <span>拜访时间：2026-06-15</span>
                        </div>
                        <p className="text-slate-700 leading-relaxed font-medium">
                          <strong>拜访目的：</strong>产品中后期进度沟通及追加预算意向了解。<br />
                          <strong>反馈纪要：</strong>客户对当前系统的安全审计模块反应良好，愿意在下阶段服务中继续深化合作。
                        </p>
                      </div>
                    </div>
                  )}

                  {activeMainTab === 'wechat' && (
                    <div className="space-y-4 text-left">
                      <span className="font-extrabold text-slate-800 text-sm block">微信联络群建设情况</span>
                      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex items-center justify-between">
                        <div>
                          <span className="font-extrabold text-slate-800 block text-xs">群聊名称: Konne.cn {detailModalItem.shortName || '客户'} 支持专属服务群</span>
                          <span className="text-slate-400 mt-1 block">建联状态：已建联（包含双方核心责任人共 8 人）</span>
                        </div>
                        <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 rounded-full font-bold border border-emerald-200 text-[10px]">运行中</span>
                      </div>
                    </div>
                  )}

                  {activeMainTab === 'expenditure' && (
                    <div className="space-y-4 text-left">
                      <span className="font-extrabold text-slate-800 text-sm block">客户年度历史累计支出 (签约总额)</span>
                      <div className="grid grid-cols-3 gap-4 font-mono">
                        <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                          <span className="text-[10px] text-slate-400 block font-sans">2024年支出</span>
                          <span className="text-sm font-extrabold text-slate-800">¥12,500,000</span>
                        </div>
                        <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                          <span className="text-[10px] text-slate-400 block font-sans">2025年支出</span>
                          <span className="text-sm font-extrabold text-slate-800">¥38,000,000</span>
                        </div>
                        <div className="bg-blue-50 p-3 rounded-lg border border-blue-100">
                          <span className="text-[10px] text-blue-500 block font-sans">2026年(至本月)</span>
                          <span className="text-sm font-extrabold text-blue-700">¥{(detailModalItem.budget || 100000).toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeMainTab === 'services' && (
                    <div className="space-y-4 text-left">
                      <span className="font-extrabold text-slate-800 text-sm block">技术售后及运行维护支持</span>
                      <div className="bg-slate-50 p-4 rounded-xl space-y-2 border border-slate-200">
                        <span className="text-slate-400 font-bold block">现行技术服务保障等级 (SLA)</span>
                        <p className="text-slate-700 leading-relaxed font-medium">
                          <strong>服务级别：</strong>7x24 专属应急支持 (响应时间 &lt; 15分钟)<br />
                          <strong>服务团队：</strong>Konne售后第二敏捷梯队（现场/远程双保障）
                        </p>
                      </div>
                    </div>
                  )}

                  {activeMainTab === 'contacts' && (
                    <div className="space-y-4 text-left animate-in fade-in duration-200">
                      <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                        <span className="font-extrabold text-slate-800 text-sm block">客户关键联系人信息 (Contacts)</span>
                        <button
                          onClick={() => startAddingContact(detailModalItem.id)}
                          className="px-3 py-1.5 text-blue-600 border border-blue-200 hover:border-blue-400 bg-blue-50/30 hover:bg-blue-50 hover:text-blue-700 rounded-lg text-xs font-black cursor-pointer transition-all flex items-center gap-1.5 select-none"
                        >
                          <Plus size={13} className="shrink-0" />
                          <span>新增联系人</span>
                        </button>
                      </div>
                      <div className="grid grid-cols-1 gap-4">
                        {(() => {
                          const projKey = contactsMap[detailModalItem.id] ? detailModalItem.id : 'default';
                          const list = contactsMap[projKey] || [];

                          return list.map((contact, index) => {
                            const borderStyleObj: React.CSSProperties = {};
                            if (index === 0) {
                              borderStyleObj.borderStyle = 'solid';
                              borderStyleObj.borderColor = '#ccd6d9';
                            } else if (index === 1 || index === 2) {
                              borderStyleObj.borderColor = '#ccd6d9';
                            }
                            return (
                              <div key={index} className="bg-slate-50 p-4 pb-12 xl:pb-4 xl:pr-20 rounded-xl border border-slate-150 relative overflow-hidden flex flex-col xl:flex-row xl:items-center gap-4" style={borderStyleObj}>
                                {contact.contactType === '决策人' && (
                                  <span className="absolute top-0 right-0 px-2.5 py-0.5 bg-blue-500 text-white text-[9px] font-black uppercase rounded-bl-lg z-10">
                                    决策人
                                  </span>
                                )}
                                {contact.contactType === '线人' && (
                                  <span className="absolute top-0 right-0 px-2.5 py-0.5 bg-amber-500 text-white text-[9px] font-black uppercase rounded-bl-lg z-10">
                                    线人
                                  </span>
                                )}
                                
                                {/* Left Section: WeChat Avatar Column */}
                                <div className="flex flex-col items-center justify-center shrink-0 w-24 py-2 bg-white border border-slate-150 rounded-xl shadow-sm">
                                  {contact.wechatLinked ? (
                                    <div className="flex flex-col items-center gap-1.5 w-full">
                                      {/* Emerald themed avatar representing active linked WeChat */}
                                      <div className="relative">
                                        <div className="w-11 h-11 rounded-full bg-emerald-50 border-2 border-emerald-400 flex items-center justify-center text-emerald-700 font-extrabold text-sm shadow-sm select-none">
                                          {contact.name.substring(0, 1)}
                                        </div>
                                        {/* Active online icon badge */}
                                        <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full ring-2 ring-white bg-emerald-500" />
                                      </div>
                                      <span className="text-[10px] text-emerald-600 font-black tracking-tight text-center px-1 truncate w-full" title={contact.wechatName}>
                                        {contact.wechatName}
                                      </span>
                                    </div>
                                  ) : (
                                    <div className="flex flex-col items-center gap-1.5 w-full">
                                      {/* Soft gray avatar representing unlinked status with a plus icon */}
                                      <div className="relative">
                                        <div className="w-11 h-11 rounded-full bg-slate-50 border-2 border-slate-200 flex items-center justify-center text-slate-400 font-extrabold text-lg select-none">
                                          +
                                        </div>
                                        {/* Inactive offline badge */}
                                        <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full ring-2 ring-white bg-slate-300" />
                                      </div>
                                      <span className="text-[10px] text-slate-400 font-bold tracking-tight text-center px-1 truncate w-full">
                                        未关联微信
                                      </span>
                                    </div>
                                  )}
                                </div>

                                {/* Middle-Left Section: Contact details */}
                                <div className="w-full xl:w-56 shrink-0 flex flex-col justify-center">
                                  <div>
                                    <div className="flex items-center gap-1.5 flex-wrap">
                                      <span className="font-extrabold text-slate-800 text-sm">{contact.name}</span>
                                      <span className="text-[10px] bg-slate-200/80 text-slate-600 px-1.5 py-0.5 rounded font-bold">{contact.role}</span>
                                      {/* Status badge: 在岗 is green, 调离 and 删除 are red */}
                                      <span className={`px-1.5 py-0.5 text-[10px] font-bold rounded select-none transition-colors ${
                                        contact.status === '在岗' 
                                          ? 'bg-emerald-500 text-white' 
                                          : 'bg-red-500 text-white'
                                      }`}>
                                        {contact.status || '在岗'}
                                      </span>
                                    </div>
                                  </div>
                                  <div className="h-px bg-slate-200/50 my-2"></div>
                                  <div className="flex flex-col gap-1 text-[11px] text-slate-500 font-medium">
                                    <div className="flex items-center gap-1.5">
                                      <span className="font-bold text-slate-400">态度：</span>
                                      {/* Stance badge: 支持我方 green, 不明确 blue, 支持竞品 red */}
                                      <span className={`px-1.5 py-0.5 text-[10px] font-bold rounded select-none transition-colors ${
                                        contact.stance === '支持我方' 
                                          ? 'bg-emerald-500 text-white' 
                                          : contact.stance === '不明确' 
                                            ? 'bg-blue-500 text-white' 
                                            : 'bg-red-500 text-white'
                                      }`}>
                                        {contact.stance || '不明确'}
                                      </span>
                                    </div>
                                    <div className="flex items-center gap-1.5 mt-1">
                                      <span className="font-bold text-slate-400">电话：</span>
                                      <span className="font-mono text-slate-700 font-bold">{contact.phone}</span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                      <span className="font-bold text-slate-400">兴趣爱好：</span>
                                      <span className="text-slate-700 font-bold">{contact.hobby}</span>
                                    </div>
                                  </div>
                                </div>

                                {/* Middle Section: Remarks (备注) */}
                                <div className="flex-1 min-w-[180px] w-full">
                                  <div className="border border-slate-200 rounded-lg p-2.5 bg-slate-50/50 min-h-[4.5rem] flex items-start gap-1.5">
                                    <span className="text-xs font-bold text-blue-600 shrink-0 select-none mt-0.5">备注:</span>
                                    <span className="text-xs text-slate-700 font-medium leading-relaxed">
                                      {contact.remark || <span className="text-slate-300 italic font-normal">暂无备注内容</span>}
                                    </span>
                                  </div>
                                </div>

                                {/* Action buttons positioned absolutely at the bottom right */}
                                <div className="absolute bottom-3 right-3 flex items-center gap-1.5 z-10">
                                  <button
                                    onClick={() => startEditingContact(detailModalItem.id, contact)}
                                    className="p-1.5 text-blue-600 border border-blue-200 rounded-lg bg-white hover:bg-blue-50/50 transition-colors cursor-pointer select-none flex items-center justify-center shadow-sm"
                                    title="编辑"
                                  >
                                    <Pencil size={12} className="shrink-0" />
                                  </button>
                                  <button
                                    onClick={() => setActiveHistoryContact({ name: contact.name, logs: contact.history || [] })}
                                    className="p-1.5 text-slate-500 border border-slate-200 rounded-lg bg-white hover:bg-slate-50 hover:text-slate-700 transition-colors cursor-pointer select-none flex items-center justify-center shadow-sm"
                                    title="历史"
                                  >
                                    <History size={12} className="shrink-0" />
                                  </button>
                                </div>
                              </div>
                            );
                          });
                        })()}
                      </div>
                    </div>
                  )}

                  {activeMainTab === 'system' && (
                    <div className="space-y-4 text-left animate-in fade-in duration-200">
                      <span className="font-extrabold text-slate-800 text-sm block">业务支撑系统及接口集成 (Systems)</span>
                      <div className="space-y-3">
                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="font-extrabold text-slate-800 text-xs">康奈Konne.cn CRM 开放接口对接</span>
                              <span className="px-1.5 py-0.5 bg-blue-50 text-blue-600 rounded text-[9px] font-black border border-blue-150">已建立联接</span>
                            </div>
                            <span className="text-[10px] text-slate-400 font-semibold block">接口令牌(Token): XA**********9500 | 运行状态: 顺畅</span>
                          </div>
                          <div className="flex flex-col text-left sm:text-right shrink-0">
                            <span className="text-[9px] font-bold text-slate-400 uppercase">最后同步</span>
                            <span className="font-mono text-slate-600 font-bold text-[11px]">2026-06-30 14:15</span>
                          </div>
                        </div>

                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="font-extrabold text-slate-800 text-xs">四川/陕西省智慧政务云平台审计总线</span>
                              <span className="px-1.5 py-0.5 bg-emerald-50 text-emerald-600 rounded text-[9px] font-black border border-emerald-150">运行中</span>
                            </div>
                            <span className="text-[10px] text-slate-400 font-semibold block">运行环境: 生产集群 | 历史可用率: 99.98%</span>
                          </div>
                          <div className="flex flex-col text-left sm:text-right shrink-0">
                            <span className="text-[9px] font-bold text-slate-400 uppercase">部署版本</span>
                            <span className="font-mono text-slate-600 font-bold text-[11px]">v2.4.12-prod</span>
                          </div>
                        </div>

                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="font-extrabold text-slate-800 text-xs">内卷业务台账系统集成</span>
                              <span className="px-1.5 py-0.5 bg-emerald-50 text-emerald-600 rounded text-[9px] font-black border border-emerald-150">已上线</span>
                            </div>
                            <span className="text-[10px] text-slate-400 font-semibold block">集成协议: HTTPS/TLS 1.3 | 数据流向: 双向同步</span>
                          </div>
                          <div className="flex flex-col text-left sm:text-right shrink-0">
                            <span className="text-[9px] font-bold text-slate-400 uppercase">健康度</span>
                            <span className="text-emerald-600 font-black text-[11px]">99% (正常)</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeMainTab === 'fast_do' && (
                    <div className="space-y-4 text-left">
                      <span className="font-extrabold text-slate-800 text-sm block">快速履职跟进任务 (FastDo)</span>
                      <div className="space-y-2.5">
                        <label className="flex items-center gap-2 bg-slate-50 p-3 rounded-lg border border-slate-200 hover:bg-slate-100 cursor-pointer select-none">
                          <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer" />
                          <span className="text-xs text-slate-700 font-extrabold">完成第一阶段边界安全加固测试并交付报告</span>
                        </label>
                        <label className="flex items-center gap-2 bg-slate-50 p-3 rounded-lg border border-slate-200 hover:bg-slate-100 cursor-pointer select-none">
                          <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer" />
                          <span className="text-xs text-slate-700 font-extrabold">与客户确认追加采购网格化安防测试项的最终工时</span>
                        </label>
                        <label className="flex items-center gap-2 bg-slate-50 p-3 rounded-lg border border-slate-200 hover:bg-slate-100 cursor-pointer select-none">
                          <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer" />
                          <span className="text-xs text-slate-700 font-extrabold">录入第二阶段回款核决单，开始提交发票申请</span>
                        </label>
                        <label className="flex items-center gap-2 bg-slate-50 p-3 rounded-lg border border-slate-200 hover:bg-slate-100 cursor-pointer select-none">
                          <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer" />
                          <span className="text-xs text-slate-700 font-extrabold">微信群聊推送本周安全合规配置可用率简报</span>
                        </label>
                      </div>
                    </div>
                  )}
                </div>

                {/* Modal Footer Actions */}
                <div className="flex items-center justify-end gap-3 px-6 py-4 bg-slate-50/50 border-t border-slate-100 shrink-0">
                  <button
                    onClick={() => setDetailModalItem(null)}
                    className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-lg cursor-pointer transition-colors text-xs shadow-md"
                  >
                    完成并返回台账
                  </button>
                </div>
              </div>
            </div>
          )
        )}

        {/* Create New Completed Record Modal */}
        {showCreateCompletedModal && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
            <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden border border-slate-100 animate-in zoom-in-95 duration-150">
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/80">
                <div className="flex items-center gap-2">
                  <span className="p-1.5 bg-blue-50 text-blue-600 rounded-lg">
                    <Plus className="w-4 h-4" />
                  </span>
                  <span className="text-sm font-extrabold text-blue-600">提报/新建{activeConfig.title}</span>
                </div>
                <button
                  onClick={() => setShowCreateCompletedModal(false)}
                  className="p-1 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Form Body */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newProjName || !newProjID || !newClient || !newBudget) {
                    alert('请填写所有必填字段');
                    return;
                  }

                  const numBudget = parseFloat(newBudget);
                  if (isNaN(numBudget)) {
                    alert('预算金额必须为数字');
                    return;
                  }

                  const newRecord = {
                    id: newProjID,
                    name: newProjName,
                    client: newClient,
                    shortName: newClient,
                    statUnit: '总部结算单元',
                    statUnitId: 'REG-001',
                    region: '四川省/成都',
                    budget: numBudget,
                    manager: newRep,
                    customerManager: newRep,
                    status: '已交付',
                    projectType: '单次项目',
                    outsourceAmount: 0,
                    isTS: false,
                    isMG: false,
                    date: newMonth + '-01',
                    startDate: newMonth + '-01',
                    endDate: newEndDate || '2026-06-29',
                    contractCount: 1,
                    pendingCollection: 0,
                    pendingInvoice: 0,
                    intro: newRemark || '由财务人员手动提报录入的已回款历史台账。',
                    bankName: newBank,
                    bankAccount: newAccount,
                    ourBank: newOurBank,
                    ourAccount: newOurAccount,
                    financialPerson: newRep,
                    paymentId: '8474' + Math.floor(10000 + Math.random() * 90000),
                    bankRemark: newRemark || '由财务人员手动提报录入的已回款历史台账。'
                  };

                  setProjectsList([newRecord, ...projectsList]);
                  setShowCreateCompletedModal(false);

                  // Reset form
                  setNewProjName('');
                  setNewProjID('');
                  setNewClient('');
                  setNewBudget('');
                  setNewEndDate('');
                  setNewRemark('');
                  setNewAccount('');
                  setNewOurBank('招商银行股份有限公司成都高新支行');
                  setNewOurAccount('511909288888883391');
                }}
                className="p-6 flex flex-col gap-4 text-left text-xs max-h-[75vh] overflow-y-auto"
              >
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-slate-400">项目名称 <span className="text-red-500">*</span></label>
                    <input
                      type="text"
                      required
                      placeholder="如：华西能源智慧大脑平台技术支撑服务"
                      value={newProjName}
                      onChange={(e) => setNewProjName(e.target.value)}
                      className="px-3 py-2 rounded-lg border border-slate-200 bg-slate-50/50 text-xs focus:ring-2 focus:ring-blue-100 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-slate-400">项目ID <span className="text-red-500">*</span></label>
                    <input
                      type="text"
                      required
                      placeholder="如：PRJ20260401"
                      value={newProjID}
                      onChange={(e) => setNewProjID(e.target.value)}
                      className="px-3 py-2 rounded-lg border border-slate-200 bg-slate-50/50 text-xs focus:ring-2 focus:ring-blue-100 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-slate-400">客户名称 <span className="text-red-500">*</span></label>
                    <input
                      type="text"
                      required
                      placeholder="如：成都公安高新区分局"
                      value={newClient}
                      onChange={(e) => setNewClient(e.target.value)}
                      className="px-3 py-2 rounded-lg border border-slate-200 bg-slate-50/50 text-xs focus:ring-2 focus:ring-blue-100 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-slate-400">回款金额（元） <span className="text-red-500">*</span></label>
                    <input
                      type="number"
                      required
                      placeholder="如：185000000"
                      value={newBudget}
                      onChange={(e) => setNewBudget(e.target.value)}
                      className="px-3 py-2 rounded-lg border border-slate-200 bg-slate-50/50 text-xs focus:ring-2 focus:ring-blue-100 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-slate-400">回款日期</label>
                    <input
                      type="date"
                      value={newEndDate}
                      onChange={(e) => setNewEndDate(e.target.value)}
                      className="px-3 py-2 rounded-lg border border-slate-200 bg-slate-50/50 text-xs focus:ring-2 focus:ring-blue-100 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-slate-400">统计月份</label>
                    <input
                      type="month"
                      value={newMonth}
                      onChange={(e) => setNewMonth(e.target.value)}
                      className="px-3 py-2 rounded-lg border border-slate-200 bg-slate-50/50 text-xs focus:ring-2 focus:ring-blue-100 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-slate-400">回款人 (录入人)</label>
                    <input
                      type="text"
                      placeholder="张华"
                      value={newRep}
                      onChange={(e) => setNewRep(e.target.value)}
                      className="px-3 py-2 rounded-lg border border-slate-200 bg-slate-50/50 text-xs focus:ring-2 focus:ring-blue-100 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-slate-400">对方银行账户名称</label>
                    <input
                      type="text"
                      placeholder="中国工商银行成都高新支行"
                      value={newBank}
                      onChange={(e) => setNewBank(e.target.value)}
                      className="px-3 py-2 rounded-lg border border-slate-200 bg-slate-50/50 text-xs focus:ring-2 focus:ring-blue-100 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-slate-400">对方账户</label>
                    <input
                      type="text"
                      placeholder="622202888888384920"
                      value={newAccount}
                      onChange={(e) => setNewAccount(e.target.value)}
                      className="px-3 py-2 rounded-lg border border-slate-200 bg-slate-50/50 text-xs focus:ring-2 focus:ring-blue-100 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-slate-400">我方回款银行</label>
                    <input
                      type="text"
                      placeholder="招商银行股份有限公司成都高新支行"
                      value={newOurBank}
                      onChange={(e) => setNewOurBank(e.target.value)}
                      className="px-3 py-2 rounded-lg border border-slate-200 bg-slate-50/50 text-xs focus:ring-2 focus:ring-blue-100 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-slate-400">我方回款账号</label>
                  <input
                    type="text"
                    placeholder="511909288888883391"
                    value={newOurAccount}
                    onChange={(e) => setNewOurAccount(e.target.value)}
                    className="px-3 py-2 rounded-lg border border-slate-200 bg-slate-50/50 text-xs focus:ring-2 focus:ring-blue-100 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-slate-400">回款备注 / 补充纪要</label>
                  <textarea
                    placeholder="请输入该笔回款的核销说明与确认用印记录..."
                    value={newRemark}
                    onChange={(e) => setNewRemark(e.target.value)}
                    rows={3}
                    className="px-3 py-2 rounded-lg border border-slate-200 bg-slate-50/50 text-xs focus:ring-2 focus:ring-blue-100 focus:border-blue-500 focus:outline-none resize-none"
                  />
                </div>

                {/* Footer Buttons */}
                <div className="flex items-center justify-end gap-3 mt-4 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setShowCreateCompletedModal(false)}
                    className="px-4 py-2 border border-slate-200 text-slate-500 hover:bg-slate-50 font-bold rounded-lg cursor-pointer transition-colors text-xs"
                  >
                    取消
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg cursor-pointer transition-colors text-xs shadow-sm"
                  >
                    提报并保存
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* OVERLAY for msg-101 */}
        {showMsg101Modal && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200 select-text">
            <div className="absolute inset-0" onClick={() => setShowMsg101Modal(false)}></div>
            
            <div className="bg-white rounded-xl border border-slate-200 shadow-xl overflow-hidden transition-all duration-300 max-w-2xl w-full relative z-50 animate-in zoom-in-95 duration-200">
              {/* Header: 产品开发提示 (Background: Orange, Text: White Bold, Right text: Black regular) */}
              <div className="bg-orange-500 px-5 py-4 border-b border-orange-600/10 flex items-center justify-between gap-2">
                <span className="text-white text-sm font-black tracking-wider font-sans">
                  产品开发提示
                </span>
                <span className="text-xs text-black font-normal font-sans opacity-95">
                  控件ID: msg-101
                </span>
              </div>
              
              {/* Content area: 14px Text, around 200 characters describing custom actions behavior */}
              <div className="p-6 flex flex-col gap-6 text-left">
                <div className="text-[14px] text-slate-600 leading-relaxed font-sans font-medium flex flex-col gap-3">
                  <p>当用户点击 所有 待办类 的消息的时候，使用新窗口打开这个消息指定的URL。</p>
                  <p>用户点击的打开新URL的地址后，这个消息依旧状态是：未读。</p>
                  <p>但是打开其他的系统的时候需要传这个 待办消息的唯一ID，用以在其他系统完成操作以后回调 本消息系统的 完成办结的接口，以触发把这个消息的状态变为 办结。</p>
                </div>
                
                {/* Button: 我知道了 */}
                <div className="flex justify-end pt-2">
                  <button
                    type="button"
                    onClick={() => setShowMsg101Modal(false)}
                    className="px-5 py-2 bg-orange-500 hover:bg-orange-600 text-white border border-orange-600 rounded-lg text-xs font-bold shadow-sm transition-all cursor-pointer active:scale-[0.98]"
                  >
                    我知道了
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Contact history logs modal */}
        {activeHistoryContact && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
            <div className="absolute inset-0" onClick={() => setActiveHistoryContact(null)}></div>
            <div className="bg-white rounded-xl border border-slate-200 shadow-xl overflow-hidden max-w-xl w-full relative z-50 animate-in zoom-in-95 duration-200 text-left">
              <div className="bg-slate-900 px-5 py-4 flex items-center justify-between">
                <span className="text-white text-sm font-black tracking-wider">
                  联系人状态变更历史 - {activeHistoryContact.name}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveHistoryContact(null)}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer text-lg leading-none"
                >
                  &times;
                </button>
              </div>
              <div className="p-6 flex flex-col gap-4">
                <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
                  {activeHistoryContact.logs && activeHistoryContact.logs.length > 0 ? (
                    activeHistoryContact.logs.map((log, lIdx) => {
                      let parsed: any = null;
                      try {
                        if (log.startsWith('{') && log.endsWith('}')) {
                          parsed = JSON.parse(log);
                        }
                      } catch (e) {
                        // ignore
                      }

                      if (parsed) {
                        return (
                          <div key={lIdx} className="border-l-2 border-blue-500 pl-4 py-1 relative">
                            <span className="absolute -left-[6px] top-1.5 block h-2.5 w-2.5 rounded-full bg-blue-500" />
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                              <span className="text-[11px] font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md font-bold animate-pulse">
                                {parsed.time}
                              </span>
                              <span className="text-[10px] text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-md font-black">
                                操作人: {parsed.editor}
                              </span>
                            </div>
                            
                            <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-2.5 text-[11px]">
                              <div className="text-[10px] font-black text-slate-400 uppercase tracking-wider border-b border-slate-200/60 pb-1 flex items-center gap-1.5">
                                <span className="text-blue-500">●</span>
                                <span>修改前快照数据 (Before Edit)</span>
                              </div>
                              
                              <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-slate-600">
                                <div>
                                  <span className="font-bold text-slate-400">姓名：</span>
                                  <span className="text-slate-800 font-extrabold">{parsed.before.name}</span>
                                </div>
                                <div>
                                  <span className="font-bold text-slate-400">职务：</span>
                                  <span className="text-slate-800 font-extrabold">{parsed.before.role}</span>
                                </div>
                                <div className="col-span-2">
                                  <span className="font-bold text-slate-400">部门：</span>
                                  <span className="text-slate-700 font-semibold">{parsed.before.dept || '无'}</span>
                                </div>
                                <div>
                                  <span className="font-bold text-slate-400">电话：</span>
                                  <span className="font-mono text-slate-700 font-semibold">{parsed.before.phone || '无'}</span>
                                </div>
                                <div>
                                  <span className="font-bold text-slate-400">爱好：</span>
                                  <span className="text-slate-700 font-semibold">{parsed.before.hobby || '无'}</span>
                                </div>
                                <div>
                                  <span className="font-bold text-slate-400">状态：</span>
                                  <span className={`px-1.5 py-0.5 rounded text-[10px] font-black ${
                                    parsed.before.status === '在岗' ? 'bg-emerald-50 text-emerald-600 border border-emerald-200' : 'bg-red-50 text-red-600 border border-red-200'
                                  }`}>{parsed.before.status}</span>
                                </div>
                                <div>
                                  <span className="font-bold text-slate-400">态度：</span>
                                  <span className={`px-1.5 py-0.5 rounded text-[10px] font-black ${
                                    parsed.before.stance === '支持我方' 
                                      ? 'bg-emerald-50 text-emerald-600 border border-emerald-200' 
                                      : parsed.before.stance === '不明确' 
                                        ? 'bg-blue-50 text-blue-600 border border-blue-200' 
                                        : 'bg-red-50 text-red-600 border border-red-200'
                                  }`}>{parsed.before.stance}</span>
                                </div>
                                <div className="col-span-2">
                                  <span className="font-bold text-slate-400">微信关联：</span>
                                  <span className="font-semibold text-slate-700">
                                    {parsed.before.wechatLinked ? `已关联 (昵称: ${parsed.before.wechatName})` : '未关联'}
                                  </span>
                                </div>
                              </div>
                              
                              <div className="border-t border-slate-200/60 pt-2 text-slate-600">
                                <span className="font-bold text-slate-400 block mb-0.5">备注：</span>
                                <span className="text-slate-700 leading-relaxed font-medium block bg-white p-2 rounded border border-slate-150">
                                  {parsed.before.remark || <span className="text-slate-300 italic font-normal">暂无备注内容</span>}
                                </span>
                              </div>
                            </div>
                          </div>
                        );
                      }

                      return (
                        <div key={lIdx} className="flex gap-2.5 items-start text-xs text-slate-600 font-medium border-l-2 border-slate-200 pl-4 py-1.5 relative">
                          <span className="absolute -left-[5px] top-2.5 block h-2 w-2 rounded-full bg-slate-300" />
                          <p className="font-mono text-slate-600">{log}</p>
                        </div>
                      );
                    })
                  ) : (
                    <span className="text-xs text-slate-400 font-bold block text-center py-4">
                      暂无变更历史
                    </span>
                  )}
                </div>
                <div className="flex justify-end pt-4 mt-2 border-t border-slate-150">
                  <button
                    type="button"
                    onClick={() => setActiveHistoryContact(null)}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-black cursor-pointer transition-colors"
                  >
                    关闭
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Contact editing modal */}
        {editingContact && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
            <div className="absolute inset-0" onClick={() => setEditingContact(null)}></div>
            <div className="bg-white rounded-xl border border-slate-200 shadow-xl overflow-hidden max-w-lg w-full relative z-50 animate-in zoom-in-95 duration-200 text-left">
              <div className="bg-slate-900 px-5 py-4 flex items-center justify-between">
                <span className="text-white text-sm font-black tracking-wider">
                  编辑联系人属性 - {editingContact.contact.name}
                </span>
                <button
                  type="button"
                  onClick={() => setEditingContact(null)}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer text-lg leading-none"
                >
                  &times;
                </button>
              </div>
              <div className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
                <div className="grid grid-cols-2 gap-3">
                  {/* Name */}
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">联系人姓名</label>
                    <input
                      type="text"
                      value={editingName}
                      onChange={(e) => setEditingName(e.target.value)}
                      className="w-full px-3 py-2 text-xs font-bold border border-slate-200 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
                    />
                  </div>

                  {/* Role */}
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">职务/角色</label>
                    <input
                      type="text"
                      value={editingRole}
                      onChange={(e) => setEditingRole(e.target.value)}
                      className="w-full px-3 py-2 text-xs font-bold border border-slate-200 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {/* Department */}
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">所在部门/科室</label>
                    <input
                      type="text"
                      value={editingDept}
                      onChange={(e) => setEditingDept(e.target.value)}
                      className="w-full px-3 py-2 text-xs font-bold border border-slate-200 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">电话号码</label>
                    <input
                      type="text"
                      value={editingPhone}
                      onChange={(e) => setEditingPhone(e.target.value)}
                      className="w-full px-3 py-2 text-xs font-bold border border-slate-200 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-400 font-mono"
                    />
                  </div>
                </div>

                {/* Hobby */}
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">兴趣爱好/偏好</label>
                  <input
                    type="text"
                    value={editingHobby}
                    onChange={(e) => setEditingHobby(e.target.value)}
                    className="w-full px-3 py-2 text-xs font-bold border border-slate-200 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
                    placeholder="如：钓鱼、书法、茶道等"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3 border-t border-slate-100 pt-3">
                  {/* Status select */}
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">当前在岗状态</label>
                    <select
                      value={editingStatus}
                      onChange={(e) => setEditingStatus(e.target.value)}
                      className="w-full px-3 py-2 text-xs font-bold border border-slate-200 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-400 cursor-pointer"
                    >
                      <option value="在岗">在岗</option>
                      <option value="调离">调离</option>
                      <option value="删除">删除</option>
                    </select>
                  </div>

                  {/* Stance select */}
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">合作支持态度</label>
                    <select
                      value={editingStance}
                      onChange={(e) => setEditingStance(e.target.value)}
                      className="w-full px-3 py-2 text-xs font-bold border border-slate-200 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-400 cursor-pointer"
                    >
                      <option value="支持我方">支持我方</option>
                      <option value="不明确">不明确</option>
                      <option value="支持竞品">支持竞品</option>
                    </select>
                  </div>
                </div>

                <div className="bg-slate-50 p-3 rounded-lg border border-slate-150 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-slate-600">关联微信状态</span>
                    <label className="relative inline-flex items-center cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={editingWechatLinked}
                        onChange={(e) => setEditingWechatLinked(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-500"></div>
                    </label>
                  </div>
                  {editingWechatLinked && (
                    <div className="animate-in slide-in-from-top-1 duration-150">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">微信昵称 / 签名</label>
                      <input
                        type="text"
                        value={editingWechatName}
                        onChange={(e) => setEditingWechatName(e.target.value)}
                        className="w-full px-3 py-1.5 text-xs font-bold border border-slate-200 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
                        placeholder="微信昵称"
                      />
                    </div>
                  )}
                </div>

                {/* Remark text area */}
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">重要备注信息</label>
                  <textarea
                    value={editingRemark}
                    onChange={(e) => setEditingRemark(e.target.value)}
                    placeholder="输入该联系人的核心关注、背景偏好、公关突破口等备注..."
                    className="w-full h-24 p-3 text-xs border border-slate-200 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-400 resize-none leading-normal"
                  />
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-slate-150">
                  <button
                    type="button"
                    onClick={resetEditingForm}
                    className="px-4 py-2 border border-amber-200 text-amber-600 bg-amber-50/40 hover:bg-amber-50 rounded-lg text-xs font-black cursor-pointer transition-colors"
                  >
                    重置
                  </button>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingContact(null)}
                      className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-black cursor-pointer transition-colors"
                    >
                      取消
                    </button>
                    <button
                      type="button"
                      onClick={saveContactEdits}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-black cursor-pointer transition-colors shadow-sm"
                    >
                      保存修改
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Contact adding modal */}
        {isAddingContact && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
            <div className="absolute inset-0" onClick={() => setIsAddingContact(null)}></div>
            <div className="bg-white rounded-xl border border-slate-200 shadow-xl overflow-hidden max-w-lg w-full relative z-50 animate-in zoom-in-95 duration-200 text-left">
              <div className="bg-slate-900 px-5 py-4 flex items-center justify-between">
                <span className="text-white text-sm font-black tracking-wider flex items-center gap-2">
                  <Plus size={16} className="text-blue-400 shrink-0" />
                  <span>新增关键联系人</span>
                </span>
                <button
                  type="button"
                  onClick={() => setIsAddingContact(null)}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer text-lg leading-none"
                >
                  &times;
                </button>
              </div>
              <div className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
                <div className="grid grid-cols-2 gap-3">
                  {/* Name */}
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">联系人姓名 <span className="text-red-500">*</span></label>
                    <input
                      type="text"
                      value={editingName}
                      onChange={(e) => setEditingName(e.target.value)}
                      placeholder="如：王科长"
                      className="w-full px-3 py-2 text-xs font-bold border border-slate-200 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
                    />
                  </div>

                  {/* Role */}
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">职务/角色 <span className="text-red-500">*</span></label>
                    <input
                      type="text"
                      value={editingRole}
                      onChange={(e) => setEditingRole(e.target.value)}
                      placeholder="如：信息化科 科长"
                      className="w-full px-3 py-2 text-xs font-bold border border-slate-200 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {/* Department */}
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">所在部门/科室</label>
                    <input
                      type="text"
                      value={editingDept}
                      onChange={(e) => setEditingDept(e.target.value)}
                      placeholder="如：信息化处"
                      className="w-full px-3 py-2 text-xs font-bold border border-slate-200 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">电话号码</label>
                    <input
                      type="text"
                      value={editingPhone}
                      onChange={(e) => setEditingPhone(e.target.value)}
                      placeholder="如：138-0928-8888"
                      className="w-full px-3 py-2 text-xs font-bold border border-slate-200 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-400 font-mono"
                    />
                  </div>
                </div>

                {/* Hobby */}
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">兴趣爱好/偏好</label>
                  <input
                    type="text"
                    value={editingHobby}
                    onChange={(e) => setEditingHobby(e.target.value)}
                    className="w-full px-3 py-2 text-xs font-bold border border-slate-200 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
                    placeholder="如：钓鱼、书法、茶道等"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3 border-t border-slate-100 pt-3">
                  {/* Status select */}
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">当前在岗状态</label>
                    <select
                      value={editingStatus}
                      onChange={(e) => setEditingStatus(e.target.value)}
                      className="w-full px-3 py-2 text-xs font-bold border border-slate-200 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-400 cursor-pointer"
                    >
                      <option value="在岗">在岗</option>
                      <option value="调离">调离</option>
                      <option value="删除">删除</option>
                    </select>
                  </div>

                  {/* Stance select */}
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">合作支持态度</label>
                    <select
                      value={editingStance}
                      onChange={(e) => setEditingStance(e.target.value)}
                      className="w-full px-3 py-2 text-xs font-bold border border-slate-200 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-400 cursor-pointer"
                    >
                      <option value="支持我方">支持我方</option>
                      <option value="不明确">不明确</option>
                      <option value="支持竞品">支持竞品</option>
                    </select>
                  </div>
                </div>

                {/* Contact Type / Classification selection */}
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-150 space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-600 block">联系人分类</label>
                  <span className="text-[9px] text-slate-400 block mb-1">设置为决策人或线人，或者留空（无分类）</span>
                  <select
                    value={editingContactType}
                    onChange={(e) => setEditingContactType(e.target.value)}
                    className="w-full px-3 py-1.5 text-xs font-bold border border-slate-200 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-400 cursor-pointer"
                  >
                    <option value="">留空 (无分类)</option>
                    <option value="决策人">决策人</option>
                    <option value="线人">线人</option>
                  </select>
                </div>

                {/* WeChat linking toggle */}
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-150 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[11px] font-bold text-slate-600 block">关联微信状态</span>
                      <span className="text-[9px] text-slate-400 block">启用该联系人对应的微信状态</span>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={editingWechatLinked}
                        onChange={(e) => setEditingWechatLinked(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-500"></div>
                    </label>
                  </div>
                  {editingWechatLinked && (
                    <div className="animate-in slide-in-from-top-1 duration-150">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">微信昵称 / 签名</label>
                      <input
                        type="text"
                        value={editingWechatName}
                        onChange={(e) => setEditingWechatName(e.target.value)}
                        className="w-full px-3 py-1.5 text-xs font-bold border border-slate-200 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
                        placeholder="输入微信昵称或签名"
                      />
                    </div>
                  )}
                </div>

                {/* Remark text area */}
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">重要备注信息</label>
                  <textarea
                    value={editingRemark}
                    onChange={(e) => setEditingRemark(e.target.value)}
                    placeholder="输入该联系人的核心关注、背景偏好、公关突破口等备注..."
                    className="w-full h-24 p-3 text-xs border border-slate-200 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-400 resize-none leading-normal"
                  />
                </div>

                <div className="flex justify-end items-center pt-4 border-t border-slate-150 gap-2">
                  <button
                    type="button"
                    onClick={() => setIsAddingContact(null)}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-black cursor-pointer transition-colors"
                  >
                    取消
                  </button>
                  <button
                    type="button"
                    onClick={saveNewContact}
                    disabled={!editingName || !editingRole}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-black cursor-pointer transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    确认新增
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
