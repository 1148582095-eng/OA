<template>
  <ContentWrap>
    <el-form class="-mb-15px" :model="queryParams" :inline="true" label-width="68px">
      <el-form-item label="操作人">
        <el-input
          v-model="queryParams.operator"
          placeholder="请输入操作人"
          clearable
          class="!w-240px"
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="操作模块">
        <el-select v-model="queryParams.module" placeholder="请选择操作模块" clearable class="!w-240px">
          <el-option v-for="item in moduleOptions" :key="item" :label="item" :value="item" />
        </el-select>
      </el-form-item>
      <el-form-item label="操作类型">
        <el-select v-model="queryParams.action" placeholder="请选择操作类型" clearable class="!w-240px">
          <el-option v-for="item in actionOptions" :key="item" :label="item" :value="item" />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button @click="handleQuery"><Icon icon="ep:search" class="mr-5px" /> 搜索</el-button>
        <el-button @click="resetQuery"><Icon icon="ep:refresh" class="mr-5px" /> 重置</el-button>
        <el-button type="success" plain @click="handleExport">
          <Icon icon="ep:download" class="mr-5px" /> 导出
        </el-button>
      </el-form-item>
    </el-form>
  </ContentWrap>

  <ContentWrap>
    <el-table :data="pagedList">
      <el-table-column label="时间" prop="operateTime" width="180" />
      <el-table-column label="操作人" prop="operator" width="100" />
      <el-table-column label="模块" prop="module" width="120" />
      <el-table-column label="操作" prop="action" width="120" />
      <el-table-column label="对象" prop="target" min-width="180" show-overflow-tooltip />
      <el-table-column label="结果" width="90">
        <template #default="{ row }">
          <el-tag :type="row.success ? 'success' : 'danger'" size="small">
            {{ row.success ? '成功' : '失败' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="IP" prop="ip" width="140" />
      <el-table-column label="操作" align="center" fixed="right" width="80">
        <template #default="{ row }">
          <el-button link type="primary" @click="openDetail(row)">详情</el-button>
        </template>
      </el-table-column>
    </el-table>
    <Pagination
      :total="filteredList.length"
      v-model:page="queryParams.pageNo"
      v-model:limit="queryParams.pageSize"
    />
  </ContentWrap>

  <Dialog v-model="detailVisible" title="审计详情" width="720">
    <el-descriptions :column="1" border>
      <el-descriptions-item label="时间">{{ detail?.operateTime }}</el-descriptions-item>
      <el-descriptions-item label="操作人">{{ detail?.operator }}</el-descriptions-item>
      <el-descriptions-item label="模块">{{ detail?.module }}</el-descriptions-item>
      <el-descriptions-item label="操作">{{ detail?.action }}</el-descriptions-item>
      <el-descriptions-item label="对象">{{ detail?.target }}</el-descriptions-item>
      <el-descriptions-item label="结果">{{ detail?.success ? '成功' : '失败' }}</el-descriptions-item>
      <el-descriptions-item label="IP">{{ detail?.ip }}</el-descriptions-item>
      <el-descriptions-item label="说明">{{ detail?.detail }}</el-descriptions-item>
    </el-descriptions>
    <el-divider content-position="left">请求快照（演示数据）</el-divider>
    <el-input :model-value="detail?.payload" type="textarea" :rows="8" readonly />
  </Dialog>
</template>

<script lang="ts" setup>
defineOptions({ name: 'OpsAuditLog' })

interface AuditRow {
  id: number
  operateTime: string
  operator: string
  module: string
  action: string
  target: string
  success: boolean
  ip: string
  detail: string
  payload: string
}

const message = useMessage()
const moduleOptions = ['流程实例', '待办任务', '权限', '登录']
const actionOptions = ['发起', '审批通过', '退回', '取消', '转办', '登录', '分配角色']

const list = ref<AuditRow[]>([
  {
    id: 1,
    operateTime: '2026-12-02 13:23:08',
    operator: 'YL测试',
    module: '待办任务',
    action: '退回',
    target: '通用审批 / 审批人',
    success: true,
    ip: '192.168.1.18',
    detail: '退回原因：111。审批方式为重新依次审批，任务跳回上一节点。',
    payload: JSON.stringify(
      {
        processInstanceId: '52f91988-ee10-11f1-bfa9-50a132787430',
        action: 'return',
        reason: '111',
        returnApproveMode: 'RESTART'
      },
      null,
      2
    )
  },
  {
    id: 2,
    operateTime: '2026-12-02 13:22:26',
    operator: '武甲',
    module: '待办任务',
    action: '审批通过',
    target: '通用审批 / 审批人',
    success: true,
    ip: '192.168.1.26',
    detail: '武甲审批通过，流程进入下一审批节点。',
    payload: JSON.stringify({ taskId: '531b6eb8-ee10-11f1-bfa9-50a132787430', action: 'approve' }, null, 2)
  },
  {
    id: 3,
    operateTime: '2026-12-02 13:22:10',
    operator: 'YL测试',
    module: '流程实例',
    action: '发起',
    target: '通用审批',
    success: true,
    ip: '192.168.1.18',
    detail: 'YL测试发起通用审批。',
    payload: JSON.stringify({ processDefinitionKey: 'tongyongshjenp', startUserId: 1 }, null, 2)
  },
  {
    id: 4,
    operateTime: '2026-12-02 11:05:41',
    operator: 'YL测试',
    module: '权限',
    action: '分配角色',
    target: '用户 武甲 → 普通用户',
    success: true,
    ip: '192.168.1.18',
    detail: '为注册用户分配普通用户角色。',
    payload: JSON.stringify({ userId: 285, roleIds: [2] }, null, 2)
  },
  {
    id: 5,
    operateTime: '2026-12-01 16:48:02',
    operator: 'YL测试',
    module: '流程实例',
    action: '取消',
    target: '请假申请 / leave-20261201-002',
    success: true,
    ip: '192.168.1.18',
    detail: '管理员取消流程实例。',
    payload: JSON.stringify({ action: 'cancel-by-admin', reason: '重复提交' }, null, 2)
  },
  {
    id: 6,
    operateTime: '2026-12-01 09:12:20',
    operator: '武甲',
    module: '登录',
    action: '登录',
    target: '管理后台',
    success: false,
    ip: '10.0.0.12',
    detail: '密码错误，登录失败（演示）。',
    payload: JSON.stringify({ username: 'wujia123', result: 'BAD_CREDENTIALS' }, null, 2)
  },
  {
    id: 7,
    operateTime: '2026-11-30 15:33:09',
    operator: 'YL测试',
    module: '待办任务',
    action: '转办',
    target: '用印申请 / 行政确认',
    success: true,
    ip: '192.168.1.18',
    detail: '将待办从测试号转办给武甲。',
    payload: JSON.stringify({ fromUser: '测试号', toUser: '武甲' }, null, 2)
  }
])

const queryParams = reactive({
  operator: '',
  module: '',
  action: '',
  pageNo: 1,
  pageSize: 10
})

const filteredList = computed(() => {
  return list.value.filter((row) => {
    const operatorOk = !queryParams.operator || row.operator.includes(queryParams.operator)
    const moduleOk = !queryParams.module || row.module === queryParams.module
    const actionOk = !queryParams.action || row.action === queryParams.action
    return operatorOk && moduleOk && actionOk
  })
})

const pagedList = computed(() => {
  const start = (queryParams.pageNo - 1) * queryParams.pageSize
  return filteredList.value.slice(start, start + queryParams.pageSize)
})

const handleQuery = () => {
  queryParams.pageNo = 1
}

const resetQuery = () => {
  queryParams.operator = ''
  queryParams.module = ''
  queryParams.action = ''
  queryParams.pageNo = 1
}

const handleExport = () => {
  message.success('演示页不连接后端，导出仅作交互示意')
}

const detailVisible = ref(false)
const detail = ref<AuditRow>()
const openDetail = (row: AuditRow) => {
  detail.value = row
  detailVisible.value = true
}
</script>
