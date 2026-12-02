/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Left sidebar navigation items
export enum MenuItem {
  // 业务看板
  BusinessDashboard = 'business_dashboard',
  FinanceDashboard = 'finance_dashboard',

  // 1. 项目管理
  ProjList = 'proj_list',
  ProjPendingList = 'proj_pending_list',
  ProjContractList = 'proj_contract_list',
  ProjProcurement = 'proj_procurement',
  ProjInvoice = 'proj_invoice',

  // 2. 客户管理
  CustDirectory = 'cust_directory',

  // 回款管理
  PaymentPendingList = 'payment_pending_list',
  PaymentCompletedList = 'payment_completed_list',
  InvoicePendingList = 'invoice_pending_list',
  InvoiceCompletedList = 'invoice_completed_list',

  // 3. 日常履职
  DutiesVisitLog = 'duties_visit_log',
  DutiesVisitAnalysis = 'duties_visit_analysis',

  // 4. 报价管理
  QuotationManagement = 'quotation_management',
  
  // 主体维护 / 操作日志
  EntityLog = 'entity_log',
  
  // 消息中心
  MessageCenter = 'message_center',
  
  // 系统设置
  SystemSettings = 'system_settings'
}

// System types
export type SystemMode = 'quotation_system' | 'contract_system';

// Operational log interface
export interface OperationLog {
  id: number;
  operationType: string;
  operator: string;
  operatorPinyin: string;
  department: string;
  content: string;
  ip: string;
  result: '成功' | '失败';
  createdAt: string;
}
