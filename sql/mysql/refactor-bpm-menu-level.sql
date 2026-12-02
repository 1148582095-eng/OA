-- 菜单层级重构：
-- 1. 侧栏首页由前端静态路由隐藏
-- 2. 审批中心下菜单提升为一级
-- 3. 流程管理提升为一级，原三级菜单仍挂在其下作为二级
-- 4. 原「工作流程」「审批中心」目录隐藏（不再出现在侧栏）

-- 流程管理：一级目录，路径改为绝对路径，子菜单相对路径不变
UPDATE `system_menu`
SET `parent_id` = 0,
    `path` = '/bpm/manager',
    `sort` = 16,
    `updater` = '1',
    `update_time` = NOW()
WHERE `id` = 149 AND `deleted` = b'0';

-- 审批中心下的菜单提升为一级（补全绝对路径，避免路由断裂）
UPDATE `system_menu`
SET `parent_id` = 0,
    `path` = '/bpm/task/create',
    `name` = '发起流程',
    `icon` = 'ep:grid',
    `sort` = 11,
    `updater` = '1',
    `update_time` = NOW()
WHERE `id` = 753 AND `deleted` = b'0';

UPDATE `system_menu`
SET `parent_id` = 0,
    `path` = '/bpm/task/my',
    `sort` = 12,
    `updater` = '1',
    `update_time` = NOW()
WHERE `id` = 164 AND `deleted` = b'0';

UPDATE `system_menu`
SET `parent_id` = 0,
    `path` = '/bpm/task/todo',
    `sort` = 13,
    `updater` = '1',
    `update_time` = NOW()
WHERE `id` = 166 AND `deleted` = b'0';

UPDATE `system_menu`
SET `parent_id` = 0,
    `path` = '/bpm/task/done',
    `sort` = 14,
    `updater` = '1',
    `update_time` = NOW()
WHERE `id` = 167 AND `deleted` = b'0';

UPDATE `system_menu`
SET `parent_id` = 0,
    `path` = '/bpm/task/copy',
    `sort` = 15,
    `updater` = '1',
    `update_time` = NOW()
WHERE `id` = 747 AND `deleted` = b'0';

-- 隐藏空目录：工作流程、审批中心
UPDATE `system_menu`
SET `visible` = b'0',
    `updater` = '1',
    `update_time` = NOW()
WHERE `id` IN (148, 163) AND `deleted` = b'0';
