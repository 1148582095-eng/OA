import React, { useState } from 'react';
import { 
  Settings, 
  ChevronDown, 
  ChevronUp, 
  Database,
  Calculator,
  LayoutDashboard,
  Briefcase,
  Users,
  CalendarRange,
  Coins
} from 'lucide-react';
import { MenuItem, SystemMode } from '../types';

interface SidebarProps {
  currentMenu: MenuItem;
  setCurrentMenu: (menu: MenuItem) => void;
  systemMode: SystemMode;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentMenu,
  setCurrentMenu,
  systemMode
}) => {
  // Collapsible configurations targeting the new organizational sections
  const [openSections, setOpenSections] = useState({
    project: true,
    payment: true,
    customer: true,
    duties: true
  });

  const toggleSection = (section: keyof typeof openSections) => {
    setOpenSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  return (
    <aside className="w-[200px] bg-[#D5EBFE] border-r border-[#b9d7f6] flex flex-col justify-between h-[calc(100vh-64px)] overflow-y-auto select-none grow-0 shrink-0 text-[#1e376b]">
      
      {/* Menu Categories */}
      <div className="py-4 flex flex-col gap-1.5" id="sidebar_menu_container">
        
        {/* 1. 业务看板 (Flat Direct Link) */}
        <div className="px-3 mb-2">
          <button
            onClick={() => setCurrentMenu(MenuItem.BusinessDashboard)}
            className={`w-full flex items-center justify-between px-3 py-2 text-xs font-semibold rounded-lg cursor-pointer transition-colors ${
              currentMenu === MenuItem.BusinessDashboard
                ? 'bg-[#1e376b] text-white font-semibold shadow-sm'
                : 'text-[#1e376b] hover:bg-blue-200/50'
            }`}
            id="menu_business_dashboard"
          >
            <span className="flex items-center gap-2">
              <LayoutDashboard className={`w-4 h-4 ${currentMenu === MenuItem.BusinessDashboard ? 'text-white' : 'text-[#1e376b]'}`} />
              <span>销售首页看板</span>
            </span>
            <span className="text-[9px] bg-blue-600/15 text-[#1e376b] px-1.5 py-0.5 rounded-full font-black scale-90">看板</span>
          </button>
        </div>

        {/* 2. 项目管理 (Folder / Collapsible) */}
        <div className="px-3">
          <button
            onClick={() => toggleSection('project')}
            className="w-full flex items-center justify-between px-3 py-2 text-xs font-bold text-[#1e376b] hover:bg-blue-200/50 rounded-lg cursor-pointer transition-colors"
            id="sec_project_new"
          >
            <span className="flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-[#1e376b]" />
              <span>项目管理</span>
            </span>
            {openSections.project ? <ChevronUp className="w-3.5 h-3.5 text-[#1e376b]" /> : <ChevronDown className="w-3.5 h-3.5 text-[#1e376b]" />}
          </button>
          
          {openSections.project && (
            <div className="mt-1 pl-4 flex flex-col gap-0.5 border-l border-[#1e376b]/20 ml-4 animate-in fade-in duration-200">
              <button
                onClick={() => setCurrentMenu(MenuItem.ProjList)}
                className={`w-full text-left px-3 py-2 text-xs rounded-md transition-all cursor-pointer ${
                  currentMenu === MenuItem.ProjList
                    ? 'bg-[#1e376b] text-white font-semibold shadow-sm'
                    : 'text-[#1e376b] hover:bg-blue-200/50'
                }`}
                id="submenu_proj_list"
              >
                已签约项目
              </button>
              <button
                onClick={() => setCurrentMenu(MenuItem.ProjPendingList)}
                className={`w-full text-left px-3 py-2 text-xs rounded-md transition-all cursor-pointer ${
                  currentMenu === MenuItem.ProjPendingList
                    ? 'bg-[#1e376b] text-white font-semibold shadow-sm'
                    : 'text-[#1e376b] hover:bg-blue-200/50'
                }`}
                id="submenu_proj_pending_list"
              >
                待签约项目
              </button>
              <button
                onClick={() => setCurrentMenu(MenuItem.ProjProcurement)}
                className={`w-full text-left px-3 py-2 text-xs rounded-md transition-all cursor-pointer ${
                  currentMenu === MenuItem.ProjProcurement
                    ? 'bg-[#1e376b] text-white font-semibold shadow-sm'
                    : 'text-[#1e376b] hover:bg-blue-200/50'
                }`}
                id="submenu_proj_procurement"
              >
                项目采购
              </button>
            </div>
          )}
        </div>

        {/* 2.5 财务管理 (Folder / Collapsible) */}
        <div className="px-3">
          <button
            onClick={() => {
              setCurrentMenu(MenuItem.FinanceDashboard);
              setOpenSections(prev => ({ ...prev, payment: true }));
            }}
            className={`w-full flex items-center justify-between px-3 py-2 text-xs font-bold rounded-lg cursor-pointer transition-colors ${
              currentMenu === MenuItem.FinanceDashboard
                ? 'bg-[#1e376b] text-white font-bold shadow-sm'
                : 'text-[#1e376b] hover:bg-blue-200/50'
            }`}
            id="sec_payment_new"
          >
            <span className="flex items-center gap-2">
              <Coins className={`w-4 h-4 ${currentMenu === MenuItem.FinanceDashboard ? 'text-white' : 'text-[#1e376b]'}`} />
              <span>财务管理</span>
            </span>
            <ChevronDown 
              className={`w-3.5 h-3.5 transition-transform duration-200 ${currentMenu === MenuItem.FinanceDashboard ? 'text-white' : 'text-[#1e376b]'} ${openSections.payment ? 'rotate-180' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                toggleSection('payment');
              }}
            />
          </button>
          
          {openSections.payment && (
            <div className="mt-1 pl-4 flex flex-col gap-0.5 border-l border-[#1e376b]/20 ml-4 animate-in fade-in duration-200">
              <button
                onClick={() => setCurrentMenu(MenuItem.PaymentPendingList)}
                className={`w-full text-left px-3 py-2 text-xs rounded-md transition-all cursor-pointer ${
                  currentMenu === MenuItem.PaymentPendingList
                    ? 'bg-[#1e376b] text-white font-semibold shadow-sm'
                    : 'text-[#1e376b] hover:bg-blue-200/50'
                }`}
                id="submenu_payment_pending"
              >
                待回款项目
              </button>
              <button
                onClick={() => setCurrentMenu(MenuItem.PaymentCompletedList)}
                className={`w-full text-left px-3 py-2 text-xs rounded-md transition-all cursor-pointer ${
                  currentMenu === MenuItem.PaymentCompletedList
                    ? 'bg-[#1e376b] text-white font-semibold shadow-sm'
                    : 'text-[#1e376b] hover:bg-blue-200/50'
                }`}
                id="submenu_payment_completed"
              >
                已回款台账
              </button>
              <button
                onClick={() => setCurrentMenu(MenuItem.InvoiceCompletedList)}
                className={`w-full text-left px-3 py-2 text-xs rounded-md transition-all cursor-pointer ${
                  currentMenu === MenuItem.InvoiceCompletedList
                    ? 'bg-[#1e376b] text-white font-semibold shadow-sm'
                    : 'text-[#1e376b] hover:bg-blue-200/50'
                }`}
                id="submenu_invoice_completed"
              >
                回款计划
              </button>
              <button
                onClick={() => setCurrentMenu(MenuItem.InvoicePendingList)}
                className={`w-full text-left px-3 py-2 text-xs rounded-md transition-all cursor-pointer ${
                  currentMenu === MenuItem.InvoicePendingList
                    ? 'bg-[#1e376b] text-white font-semibold shadow-sm'
                    : 'text-[#1e376b] hover:bg-blue-200/50'
                }`}
                id="submenu_invoice_pending"
              >
                待开发票
              </button>
              <button
                onClick={() => setCurrentMenu(MenuItem.ProjInvoice)}
                className={`w-full text-left px-3 py-2 text-xs rounded-md transition-all cursor-pointer ${
                  currentMenu === MenuItem.ProjInvoice
                    ? 'bg-[#1e376b] text-white font-semibold shadow-sm'
                    : 'text-[#1e376b] hover:bg-blue-200/50'
                }`}
                id="submenu_proj_invoice"
              >
                发票管理
              </button>
            </div>
          )}
        </div>

        {/* 3. 客户管理 (Folder / Collapsible) */}
        <div className="px-3">
          <button
            onClick={() => toggleSection('customer')}
            className="w-full flex items-center justify-between px-3 py-2 text-xs font-bold text-[#1e376b] hover:bg-blue-200/50 rounded-lg cursor-pointer transition-colors"
            id="sec_customer_new"
          >
            <span className="flex items-center gap-2">
              <Users className="w-4 h-4 text-[#1e376b]" />
              <span>客户管理</span>
            </span>
            {openSections.customer ? <ChevronUp className="w-3.5 h-3.5 text-[#1e376b]" /> : <ChevronDown className="w-3.5 h-3.5 text-[#1e376b]" />}
          </button>
          
          {openSections.customer && (
            <div className="mt-1 pl-4 flex flex-col gap-0.5 border-l border-[#1e376b]/20 ml-4 animate-in fade-in duration-200">
              <button
                onClick={() => setCurrentMenu(MenuItem.CustDirectory)}
                className={`w-full text-left px-3 py-2 text-xs rounded-md transition-all cursor-pointer ${
                  currentMenu === MenuItem.CustDirectory
                    ? 'bg-[#1e376b] text-white font-semibold shadow-sm'
                    : 'text-[#1e376b] hover:bg-blue-200/50'
                }`}
                id="submenu_cust_directory"
              >
                客户名录
              </button>
            </div>
          )}
        </div>

        {/* 4. 日常履职 (Folder / Collapsible) */}
        <div className="px-3">
          <button
            onClick={() => toggleSection('duties')}
            className="w-full flex items-center justify-between px-3 py-2 text-xs font-bold text-[#1e376b] hover:bg-blue-200/50 rounded-lg cursor-pointer transition-colors"
            id="sec_duties_new"
          >
            <span className="flex items-center gap-2">
              <CalendarRange className="w-4 h-4 text-[#1e376b]" />
              <span>日常履职</span>
            </span>
            {openSections.duties ? <ChevronUp className="w-3.5 h-3.5 text-[#1e376b]" /> : <ChevronDown className="w-3.5 h-3.5 text-[#1e376b]" />}
          </button>
          
          {openSections.duties && (
            <div className="mt-1 pl-4 flex flex-col gap-0.5 border-l border-[#1e376b]/20 ml-4 animate-in fade-in duration-200">
              <button
                onClick={() => setCurrentMenu(MenuItem.DutiesVisitLog)}
                className={`w-full text-left px-3 py-2 text-xs rounded-md transition-all cursor-pointer ${
                  currentMenu === MenuItem.DutiesVisitLog
                    ? 'bg-[#1e376b] text-white font-semibold shadow-sm'
                    : 'text-[#1e376b] hover:bg-blue-200/50'
                }`}
                id="submenu_duties_visit_log"
              >
                拜访记录
              </button>
              <button
                onClick={() => setCurrentMenu(MenuItem.DutiesVisitAnalysis)}
                className={`w-full text-left px-3 py-2 text-xs rounded-md transition-all cursor-pointer ${
                  currentMenu === MenuItem.DutiesVisitAnalysis
                    ? 'bg-[#1e376b] text-white font-semibold shadow-sm'
                    : 'text-[#1e376b] hover:bg-blue-200/50'
                }`}
                id="submenu_duties_visit_analysis"
              >
                拜访分析
              </button>
            </div>
          )}
        </div>

        {/* 5. 报价管理 (Flat direct menu item as requested) */}
        <div className="px-3">
          <button
            onClick={() => setCurrentMenu(MenuItem.QuotationManagement)}
            className={`w-full flex items-center justify-between px-3 py-2.5 text-xs font-bold rounded-lg cursor-pointer transition-colors ${
              currentMenu === MenuItem.QuotationManagement
                ? 'bg-[#1e376b] text-white font-semibold shadow-sm'
                : 'text-[#1e376b] hover:bg-blue-200/50'
            }`}
            id="menu_quotation_management_new"
          >
            <span className="flex items-center gap-2">
              <Calculator className="w-4 h-4 text-[#1e376b]" />
              <span>报价管理</span>
            </span>
            <span className="text-[9px] bg-emerald-600/10 text-emerald-800 px-1.5 py-0.5 rounded font-black">清单</span>
          </button>
        </div>

        {/* Divider line above admin units */}
        <div className="px-3 mt-4 border-t border-[#1e376b]/15 pt-4">
          {/* 主体维护日志 */}
          <button
            onClick={() => setCurrentMenu(MenuItem.EntityLog)}
            className={`w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold rounded-lg cursor-pointer ${
              currentMenu === MenuItem.EntityLog
                ? 'bg-[#1e376b] text-[#ffffff] font-bold shadow-sm'
                : 'text-[#1e376b] hover:bg-blue-200/50'
            }`}
            id="menu_entity_log"
          >
            <Database className="w-4 h-4 text-[#1e376b]" />
            <span>主体维护日志</span>
          </button>
        </div>

        {/* 系统设置 */}
        <div className="px-3">
          <button
            onClick={() => setCurrentMenu(MenuItem.SystemSettings)}
            className={`w-full flex items-center justify-between px-3 py-2 text-xs font-semibold rounded-lg cursor-pointer ${
              currentMenu === MenuItem.SystemSettings 
                ? 'bg-[#1e376b] text-white font-semibold shadow-sm' 
                : 'text-[#1e376b] hover:bg-blue-200/50'
            }`}
            id="menu_system_settings"
          >
            <span className="flex items-center gap-2">
              <Settings className="w-4 h-4 text-[#1e376b]" />
              <span>系统设置</span>
            </span>
            <ChevronUp className="w-3.5 h-3.5 text-[#1e376b]" />
          </button>
        </div>

      </div>

    </aside>
  );
};
