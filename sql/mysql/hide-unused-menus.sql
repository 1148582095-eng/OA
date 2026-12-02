-- 侧边栏只保留：系统管理、报表管理、工作流程、OA 办公协同
UPDATE `system_menu`
SET `visible` = b'0', `updater` = '1', `update_time` = NOW()
WHERE `deleted` = b'0'
  AND `parent_id` = 0
  AND `id` NOT IN (1, 148, 207, 8200);

-- 隐藏工作流下的 OA 示例（真实 OA 在「OA 办公协同」）
UPDATE `system_menu`
SET `visible` = b'0', `updater` = '1', `update_time` = NOW()
WHERE `id` = 3 AND `deleted` = b'0';
