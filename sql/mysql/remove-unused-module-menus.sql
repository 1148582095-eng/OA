-- 软删除已下线业务模块菜单：
-- 会员中心、mall 商城、EAM、CRM、ERP、WMS、MES、HRM、FMS、PMS、
-- AI 大模型、AI Agent、IOT、IM、MP 公众号、网站管理
-- 保留：系统管理、基础设施、工作流程、OA、报表（如仍存在）

UPDATE `system_menu`
SET `deleted` = b'1', `updater` = '1', `update_time` = NOW()
WHERE `deleted` = b'0'
  AND (
        `path` IN (
          '/mall', '/member', '/crm', '/erp', '/iot', '/mes', '/wms', '/hrm', '/fms', '/pms',
          '/ai', '/ai1', '/im', '/mp', '/eam', '/cms', '/product', '/trade', '/promotion'
        )
     OR `path` LIKE '/mall/%'
     OR `path` LIKE '/member/%'
     OR `path` LIKE '/crm/%'
     OR `path` LIKE '/erp/%'
     OR `path` LIKE '/iot/%'
     OR `path` LIKE '/mes/%'
     OR `path` LIKE '/wms/%'
     OR `path` LIKE '/hrm/%'
     OR `path` LIKE '/fms/%'
     OR `path` LIKE '/pms/%'
     OR `path` LIKE '/ai/%'
     OR `path` LIKE '/ai1/%'
     OR `path` LIKE '/im/%'
     OR `path` LIKE '/mp/%'
     OR `path` LIKE '/eam/%'
     OR `path` LIKE '/cms/%'
     OR `component` LIKE 'mall/%'
     OR `component` LIKE 'member/%'
     OR `component` LIKE 'crm/%'
     OR `component` LIKE 'erp/%'
     OR `component` LIKE 'iot/%'
     OR `component` LIKE 'mes/%'
     OR `component` LIKE 'wms/%'
     OR `component` LIKE 'hrm/%'
     OR `component` LIKE 'fms/%'
     OR `component` LIKE 'pms/%'
     OR `component` LIKE 'ai/%'
     OR `component` LIKE 'ai1/%'
     OR `component` LIKE 'im/%'
     OR `component` LIKE 'mp/%'
     OR `component` LIKE 'eam/%'
     OR `component` LIKE 'cms/%'
  );

-- 级联软删子菜单（执行多次覆盖多层）
UPDATE `system_menu` c
    INNER JOIN `system_menu` p ON c.`parent_id` = p.`id`
SET c.`deleted` = b'1', c.`updater` = '1', c.`update_time` = NOW()
WHERE c.`deleted` = b'0' AND p.`deleted` = b'1';

UPDATE `system_menu` c
    INNER JOIN `system_menu` p ON c.`parent_id` = p.`id`
SET c.`deleted` = b'1', c.`updater` = '1', c.`update_time` = NOW()
WHERE c.`deleted` = b'0' AND p.`deleted` = b'1';

UPDATE `system_menu` c
    INNER JOIN `system_menu` p ON c.`parent_id` = p.`id`
SET c.`deleted` = b'1', c.`updater` = '1', c.`update_time` = NOW()
WHERE c.`deleted` = b'0' AND p.`deleted` = b'1';
