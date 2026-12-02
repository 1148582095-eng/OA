-- 运维监控：一级菜单；实例管理从流程管理迁入；新增异常中心、审计日志演示页

INSERT INTO `system_menu` (
  `id`, `name`, `permission`, `type`, `sort`, `parent_id`, `path`, `icon`, `component`, `component_name`,
  `status`, `visible`, `keep_alive`, `always_show`, `creator`, `create_time`, `updater`, `update_time`, `deleted`
) VALUES (
  26001, '运维监控', '', 1, 17, 0, '/ops', 'ep:odometer', NULL, NULL,
  0, b'1', b'1', b'1', '1', NOW(), '1', NOW(), b'0'
) ON DUPLICATE KEY UPDATE
  `name` = VALUES(`name`),
  `type` = VALUES(`type`),
  `sort` = VALUES(`sort`),
  `parent_id` = VALUES(`parent_id`),
  `path` = VALUES(`path`),
  `icon` = VALUES(`icon`),
  `visible` = VALUES(`visible`),
  `deleted` = b'0',
  `updater` = '1',
  `update_time` = NOW();

UPDATE `system_menu`
SET `name` = '实例管理',
    `parent_id` = 26001,
    `path` = 'instance',
    `sort` = 1,
    `updater` = '1',
    `update_time` = NOW()
WHERE `id` = 754 AND `deleted` = b'0';

INSERT INTO `system_menu` (
  `id`, `name`, `permission`, `type`, `sort`, `parent_id`, `path`, `icon`, `component`, `component_name`,
  `status`, `visible`, `keep_alive`, `always_show`, `creator`, `create_time`, `updater`, `update_time`, `deleted`
) VALUES (
  26002, '异常中心', '', 2, 2, 26001, 'exception', 'ep:warning-filled', 'ops/exception/index', 'OpsExceptionCenter',
  0, b'1', b'1', b'1', '1', NOW(), '1', NOW(), b'0'
) ON DUPLICATE KEY UPDATE
  `name` = VALUES(`name`),
  `parent_id` = VALUES(`parent_id`),
  `path` = VALUES(`path`),
  `icon` = VALUES(`icon`),
  `component` = VALUES(`component`),
  `component_name` = VALUES(`component_name`),
  `deleted` = b'0',
  `updater` = '1',
  `update_time` = NOW();

INSERT INTO `system_menu` (
  `id`, `name`, `permission`, `type`, `sort`, `parent_id`, `path`, `icon`, `component`, `component_name`,
  `status`, `visible`, `keep_alive`, `always_show`, `creator`, `create_time`, `updater`, `update_time`, `deleted`
) VALUES (
  26003, '审计日志', '', 2, 3, 26001, 'audit-log', 'ep:notebook', 'ops/auditLog/index', 'OpsAuditLog',
  0, b'1', b'1', b'1', '1', NOW(), '1', NOW(), b'0'
) ON DUPLICATE KEY UPDATE
  `name` = VALUES(`name`),
  `parent_id` = VALUES(`parent_id`),
  `path` = VALUES(`path`),
  `icon` = VALUES(`icon`),
  `component` = VALUES(`component`),
  `component_name` = VALUES(`component_name`),
  `deleted` = b'0',
  `updater` = '1',
  `update_time` = NOW();
