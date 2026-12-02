<template>
  <div class="mb-16px grid grid-cols-2 gap-12px xl:grid-cols-4">
    <el-card shadow="never" :body-style="{ padding: '12px 16px' }">
      <div class="text-14px text-[var(--el-text-color-secondary)]">待处理异常</div>
      <div class="mt-4px text-22px text-[var(--el-color-warning)] font-600 leading-28px">
        {{ pendingCount }}
      </div>
    </el-card>
    <el-card shadow="never" :body-style="{ padding: '12px 16px' }">
      <div class="text-14px text-[var(--el-text-color-secondary)]">回写失败</div>
      <div class="mt-4px text-22px font-600 leading-28px">{{ typeCount('writeback') }}</div>
    </el-card>
    <el-card shadow="never" :body-style="{ padding: '12px 16px' }">
      <div class="text-14px text-[var(--el-text-color-secondary)]">拉取失败</div>
      <div class="mt-4px text-22px font-600 leading-28px">{{ typeCount('pull') }}</div>
    </el-card>
    <el-card shadow="never" :body-style="{ padding: '12px 16px' }">
      <div class="text-14px text-[var(--el-text-color-secondary)]">今日自动重试成功</div>
      <div class="mt-4px text-22px font-600 leading-28px">{{ todayAutoRetrySuccess }}</div>
    </el-card>
  </div>

  <ContentWrap>
    <el-tabs v-model="activeTab" @tab-change="handleQuery">
      <el-tab-pane :label="`全部 ${pendingCount}`" name="all" />
      <el-tab-pane :label="`回写失败 ${typeCount('writeback')}`" name="writeback" />
      <el-tab-pane :label="`拉取失败 ${typeCount('pull')}`" name="pull" />
      <el-tab-pane :label="`回调超时 ${typeCount('callback')}`" name="callback" />
      <el-tab-pane :label="`通知失败 ${typeCount('notify')}`" name="notify" />
      <el-tab-pane :label="`已处理 ${processedCount}`" name="processed" />
    </el-tabs>

    <el-form class="-mb-15px mt-8px" :inline="true" :model="queryParams" label-width="68px">
      <el-form-item label="单号" prop="instanceNo">
        <el-input
          v-model="queryParams.instanceNo"
          class="!w-240px"
          clearable
          placeholder="请输入单号"
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="来源系统" prop="bizSystem">
        <el-select
          v-model="queryParams.bizSystem"
          class="!w-240px"
          clearable
          placeholder="全部"
        >
          <el-option v-for="item in bizSystemOptions" :key="item" :label="item" :value="item" />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button @click="handleQuery"><Icon class="mr-5px" icon="ep:search" /> 搜索</el-button>
        <el-button @click="resetQuery"><Icon class="mr-5px" icon="ep:refresh" /> 重置</el-button>
      </el-form-item>
    </el-form>
  </ContentWrap>

  <ContentWrap>
    <el-table :data="pagedList">
      <el-table-column label="实例" min-width="150" prop="instanceNo" />
      <el-table-column label="流程" min-width="120" prop="processName" />
      <el-table-column label="业务系统" prop="bizSystem" width="120">
        <template #default="{ row }">
          <el-tag size="small">{{ row.bizSystem }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="环节" prop="nodeName" width="140" />
      <el-table-column label="失败原因" min-width="240" prop="reason" show-overflow-tooltip>
        <template #default="{ row }">
          <span class="text-[var(--el-color-warning)]">{{ row.reason }}</span>
        </template>
      </el-table-column>
      <el-table-column align="center" label="已重试" prop="retryCount" width="90" />
      <el-table-column align="center" label="发生时间" prop="occurTime" width="180" />
      <el-table-column align="center" fixed="right" label="操作" width="200">
        <template #default="{ row }">
          <el-button v-if="row.status === 'pending'" link type="primary" @click="handleRetry(row)">
            重试
          </el-button>
          <el-button link type="primary" @click="openDetail(row)">详情</el-button>
          <el-button
            v-if="row.status === 'pending'"
            link
            type="primary"
            @click="handleResolve(row)"
          >
            标记处理
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <Pagination
      v-model:limit="queryParams.pageSize"
      v-model:page="queryParams.pageNo"
      :total="filteredList.length"
    />
  </ContentWrap>

  <Dialog v-model="detailVisible" title="异常详情" width="640">
    <el-descriptions :column="1" border>
      <el-descriptions-item label="实例">{{ detail?.instanceNo }}</el-descriptions-item>
      <el-descriptions-item label="流程">{{ detail?.processName }}</el-descriptions-item>
      <el-descriptions-item label="业务系统">{{ detail?.bizSystem }}</el-descriptions-item>
      <el-descriptions-item label="环节">{{ detail?.nodeName }}</el-descriptions-item>
      <el-descriptions-item label="失败类型">{{ typeLabel(detail?.type) }}</el-descriptions-item>
      <el-descriptions-item label="失败原因">{{ detail?.reason }}</el-descriptions-item>
      <el-descriptions-item label="已重试">{{ detail?.retryCount }}</el-descriptions-item>
      <el-descriptions-item label="发生时间">{{ detail?.occurTime }}</el-descriptions-item>
      <el-descriptions-item label="状态">
        {{ detail?.status === 'processed' ? '已处理' : '待处理' }}
      </el-descriptions-item>
      <el-descriptions-item label="说明">{{ detail?.detail }}</el-descriptions-item>
    </el-descriptions>
  </Dialog>
</template>

<script lang="ts" setup>
import { ElMessageBox } from 'element-plus'

defineOptions({ name: 'OpsExceptionCenter' })

type ExceptionType = 'writeback' | 'pull' | 'callback' | 'notify'
type ExceptionStatus = 'pending' | 'processed'

interface ExceptionRow {
  id: number
  instanceNo: string
  processName: string
  bizSystem: string
  nodeName: string
  type: ExceptionType
  reason: string
  retryCount: number
  occurTime: string
  status: ExceptionStatus
  detail: string
}

const message = useMessage()
const typeMap: Record<ExceptionType, string> = {
  writeback: '回写失败',
  pull: '拉取失败',
  callback: '回调超时',
  notify: '通知失败'
}
const bizSystemOptions = ['合同管理', '费用报销', '采购系统', 'HR系统', 'CRM']

const todayAutoRetrySuccess = ref(17)
const list = ref<ExceptionRow[]>([
  {
    id: 1,
    instanceNo: 'HT-2026-11861',
    processName: '合同审批',
    bizSystem: '合同管理',
    nodeName: '结果回写',
    type: 'writeback',
    reason: '连接超时（5000ms）',
    retryCount: 3,
    occurTime: '2026-12-01 08:02:00',
    status: 'pending',
    detail: '回写合同状态时业务系统无响应，已自动重试 3 次。'
  },
  {
    id: 2,
    instanceNo: 'BX-2026-03290',
    processName: '费用报销',
    bizSystem: '费用报销',
    nodeName: '结果回写',
    type: 'writeback',
    reason: '业务系统返回 409：单据已关闭',
    retryCount: 1,
    occurTime: '2026-12-01 07:41:00',
    status: 'pending',
    detail: '目标单据在业务系统已关闭，回写被拒绝。'
  },
  {
    id: 3,
    instanceNo: 'CG-2026-00911',
    processName: '采购申请',
    bizSystem: '采购系统',
    nodeName: '表单数据拉取',
    type: 'pull',
    reason: '返回 500 Internal Error',
    retryCount: 5,
    occurTime: '2026-11-11 22:15:00',
    status: 'pending',
    detail: '拉取采购单详情失败，采购系统返回 500。'
  },
  {
    id: 4,
    instanceNo: 'HR-2026-00405',
    processName: '员工转正',
    bizSystem: 'HR系统',
    nodeName: '等待外部回调',
    type: 'callback',
    reason: '超过 72 小时未回调',
    retryCount: 0,
    occurTime: '2026-11-11 10:00:00',
    status: 'pending',
    detail: '等待 HR 系统转正结果回调超时。'
  },
  {
    id: 5,
    instanceNo: 'CRM-2026-0199',
    processName: '价格审批',
    bizSystem: 'CRM',
    nodeName: '事件通知',
    type: 'notify',
    reason: '签名校验失败',
    retryCount: 2,
    occurTime: '2026-11-10 16:30:00',
    status: 'pending',
    detail: '回调通知验签失败，对端未接受本次事件。'
  },
  {
    id: 6,
    instanceNo: 'QJ-2026-01002',
    processName: '请假申请',
    bizSystem: 'HR系统',
    nodeName: '结果回写',
    type: 'writeback',
    reason: '连接超时（5000ms）',
    retryCount: 2,
    occurTime: '2026-11-09 14:20:00',
    status: 'processed',
    detail: '已人工核对假期余额并标记处理。'
  }
])

const activeTab = ref('all')
const queryParams = reactive({
  instanceNo: '',
  bizSystem: '',
  pageNo: 1,
  pageSize: 10
})

const pendingCount = computed(() => list.value.filter((item) => item.status === 'pending').length)
const processedCount = computed(() => list.value.filter((item) => item.status === 'processed').length)
const typeCount = (type: ExceptionType) =>
  list.value.filter((item) => item.status === 'pending' && item.type === type).length

const typeLabel = (type?: ExceptionType) => (type ? typeMap[type] : '-')

const filteredList = computed(() => {
  return list.value.filter((row) => {
    if (activeTab.value === 'processed') {
      if (row.status !== 'processed') return false
    } else {
      if (row.status !== 'pending') return false
      if (activeTab.value !== 'all' && row.type !== activeTab.value) return false
    }
    const noOk =
      !queryParams.instanceNo ||
      row.instanceNo.toLowerCase().includes(queryParams.instanceNo.toLowerCase())
    const sysOk = !queryParams.bizSystem || row.bizSystem === queryParams.bizSystem
    return noOk && sysOk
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
  queryParams.instanceNo = ''
  queryParams.bizSystem = ''
  queryParams.pageNo = 1
}

const detailVisible = ref(false)
const detail = ref<ExceptionRow>()
const openDetail = (row: ExceptionRow) => {
  detail.value = row
  detailVisible.value = true
}

const handleRetry = async (row: ExceptionRow) => {
  await ElMessageBox.confirm(`确认重试实例 ${row.instanceNo} 的「${row.nodeName}」？`, '重试', {
    type: 'warning'
  })
  row.retryCount += 1
  todayAutoRetrySuccess.value += 1
  message.success('已发起重试（演示）')
}

const handleResolve = async (row: ExceptionRow) => {
  await ElMessageBox.confirm(`确认将实例 ${row.instanceNo} 标记为已处理？`, '标记处理', {
    type: 'warning'
  })
  row.status = 'processed'
  message.success('已标记处理（演示）')
}
</script>
