<template>
  <!-- 第一步，通过流程定义的列表，选择对应的流程 -->
  <template v-if="!selectProcessDefinition">
    <el-input
      v-model="searchName"
      class="!w-50% mb-15px"
      placeholder="请输入流程名称"
      clearable
      @input="handleQuery"
      @clear="handleQuery"
    >
      <template #prefix>
        <Icon icon="ep:search" />
      </template>
    </el-input>
    <ContentWrap
      :class="{ 'process-definition-container': filteredProcessDefinitionList?.length }"
      class="position-relative pb-20px h-700px"
      v-loading="loading"
    >
      <el-row v-if="filteredProcessDefinitionList?.length" :gutter="20" class="!flex-nowrap">
        <el-col :span="5">
          <div class="flex flex-col">
            <div
              class="category-item"
              :class="{ 'is-active': activeCategoryCode === ALL_CATEGORY_CODE }"
              @click="handleCategoryClick(ALL_CATEGORY_CODE)"
            >
              全部
            </div>
            <div
              v-for="category in availableCategories"
              :key="category.code"
              class="category-item"
              :class="{ 'is-active': activeCategoryCode === category.code }"
              @click="handleCategoryClick(category.code)"
            >
              {{ category.name }}
            </div>
          </div>
        </el-col>
        <el-col :span="19">
          <el-scrollbar height="700">
            <div
              class="mb-20px pl-10px"
              v-for="group in displayedGroups"
              :key="group.code"
            >
              <h3 class="text-18px font-bold mb-10px mt-5px">
                {{ group.name }}
              </h3>
              <div class="grid grid-cols-3 gap3">
                <el-tooltip
                  v-for="definition in group.definitions"
                  :key="definition.id"
                  :content="definition.description"
                  :disabled="!definition.description || definition.description.trim().length === 0"
                  placement="top"
                >
                  <el-card
                    shadow="hover"
                    class="cursor-pointer definition-item-card"
                    @click="handleSelect(definition)"
                  >
                    <template #default>
                      <div class="flex">
                        <el-image
                          v-if="definition.icon"
                          :src="definition.icon"
                          class="w-32px h-32px"
                        />
                        <div v-else class="flow-icon">
                          <span style="font-size: 12px; color: #fff">
                            {{ subString(definition.name, 0, 2) }}
                          </span>
                        </div>
                        <el-text class="!ml-10px" size="large">{{ definition.name }}</el-text>
                      </div>
                    </template>
                  </el-card>
                </el-tooltip>
              </div>
            </div>
          </el-scrollbar>
        </el-col>
      </el-row>
      <el-empty class="!py-200px" :image-size="200" description="没有找到搜索结果" v-else />
    </ContentWrap>
  </template>

  <!-- 第二步，填写表单，进行流程的提交 -->
  <ProcessDefinitionDetail
    v-else
    ref="processDefinitionDetailRef"
    :selectProcessDefinition="selectProcessDefinition"
    @cancel="selectProcessDefinition = undefined"
  />
</template>

<script lang="ts" setup>
import * as DefinitionApi from '@/api/bpm/definition'
import * as ProcessInstanceApi from '@/api/bpm/processInstance'
import { CategoryApi, CategoryVO } from '@/api/bpm/category'
import ProcessDefinitionDetail from './ProcessDefinitionDetail.vue'
import { groupBy } from 'lodash-es'
import { subString } from '@/utils/index'
import { useEmitt } from '@/hooks/web/useEmitt'

defineOptions({ name: 'BpmProcessInstanceCreate' })

const route = useRoute() // 路由
const message = useMessage() // 消息

const ALL_CATEGORY_CODE = 'ALL'
const searchName = ref('') // 当前搜索关键字
const processInstanceId: any = route.query.processInstanceId // 流程实例编号。场景：重新发起时
const loading = ref(true) // 加载中
const categoryList = ref<CategoryVO[]>([]) // 分类的列表
const activeCategoryCode = ref(ALL_CATEGORY_CODE) // 选中的分类，默认全部
const processDefinitionList = ref<any[]>([]) // 流程定义的列表

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    // 所有流程分类数据
    await getCategoryList()
    // 所有流程定义数据
    await getProcessDefinitionList()

    // 如果 processInstanceId 非空，说明是重新发起
    if (processInstanceId?.length > 0) {
      const processInstance = await ProcessInstanceApi.getProcessInstance(processInstanceId)
      if (!processInstance) {
        message.error('重新发起流程失败，原因：流程实例不存在')
        return
      }
      const processDefinition = processDefinitionList.value.find(
        (item: any) => item.key == processInstance.processDefinition?.key
      )
      if (!processDefinition) {
        message.error('重新发起流程失败，原因：流程定义不存在')
        return
      }
      await handleSelect(processDefinition, processInstance.formVariables)
    }
  } finally {
    loading.value = false
  }
}

/** 获取所有流程分类数据 */
const getCategoryList = async () => {
  try {
    // 流程分类
    categoryList.value = await CategoryApi.getCategorySimpleList()
  } finally {
  }
}

/** 获取所有流程定义数据 */
const getProcessDefinitionList = async () => {
  try {
    // 流程定义
    processDefinitionList.value = await DefinitionApi.getProcessDefinitionList({
      suspensionState: 1
    })
    // 初始化过滤列表为全部流程定义
    filteredProcessDefinitionList.value = processDefinitionList.value
    activeCategoryCode.value = ALL_CATEGORY_CODE
  } finally {
  }
}

/** 搜索流程 */
const filteredProcessDefinitionList = ref([]) // 用于存储搜索过滤后的流程定义
const handleQuery = () => {
  if (searchName.value.trim()) {
    filteredProcessDefinitionList.value = processDefinitionList.value.filter((definition: any) =>
      definition.name.toLowerCase().includes(searchName.value.toLowerCase())
    )
  } else {
    filteredProcessDefinitionList.value = processDefinitionList.value
  }
  if (
    activeCategoryCode.value !== ALL_CATEGORY_CODE &&
    !filteredProcessDefinitionList.value.some((definition: any) =>
      matchCategory(definition, activeCategoryCode.value)
    )
  ) {
    activeCategoryCode.value = ALL_CATEGORY_CODE
  }
}

const matchCategory = (definition: any, categoryCode: string) => {
  return definition?.category === categoryCode || definition?.categoryName === categoryCode
}

const getCategoryName = (categoryCode: string) => {
  return categoryList.value.find((ctg) => ctg.code === categoryCode)?.name || categoryCode
}

/** 搜索后按分类分组，并按分类列表顺序排列 */
const processDefinitionGroup = computed(() => {
  const grouped = groupBy(filteredProcessDefinitionList.value, (item: any) => item.category)
  const ordered: { code: string; name: string; definitions: any[] }[] = []
  categoryList.value.forEach((category) => {
    const definitions = grouped[category.code]
    if (definitions?.length) {
      ordered.push({ code: category.code, name: category.name, definitions })
    }
  })
  Object.keys(grouped).forEach((code) => {
    if (!ordered.some((item) => item.code === code) && grouped[code]?.length) {
      ordered.push({ code, name: getCategoryName(code), definitions: grouped[code] })
    }
  })
  return ordered
})

/** 右侧展示：全部按分类展示；点某个分类则只留该类 */
const displayedGroups = computed(() => {
  if (activeCategoryCode.value === ALL_CATEGORY_CODE) {
    return processDefinitionGroup.value
  }
  return processDefinitionGroup.value.filter((item) => item.code === activeCategoryCode.value)
})

const handleCategoryClick = (categoryCode: string) => {
  activeCategoryCode.value = categoryCode
}

// ========== 表单相关 ==========
const selectProcessDefinition = ref() // 选择的流程定义
const processDefinitionDetailRef = ref()

/** 处理选择流程的按钮操作 **/
const handleSelect = async (row, formVariables?) => {
  // 设置选择的流程
  selectProcessDefinition.value = row
  // 初始化流程定义详情
  await nextTick()
  processDefinitionDetailRef.value?.initProcessInfo(row, formVariables)
}

/** 过滤出有流程的分类列表。目的：只展示有流程的分类 */
const availableCategories = computed(() => {
  const codes = new Set(processDefinitionGroup.value.map((item) => item.code))
  return categoryList.value.filter((category) => codes.has(category.code))
})

/** 发布后再次进入：重新拉取分类和可发起流程，不整页刷新 */
const refreshProcessList = async () => {
  loading.value = true
  try {
    await getCategoryList()
    await getProcessDefinitionList()
    handleQuery()
  } finally {
    loading.value = false
  }
}

const isFirstActivate = ref(true)
onActivated(() => {
  if (isFirstActivate.value) {
    isFirstActivate.value = false
    return
  }
  if (selectProcessDefinition.value) {
    return
  }
  refreshProcessList()
})

useEmitt({
  name: 'bpm-process-create-refresh',
  callback: () => {
    selectProcessDefinition.value = undefined
    refreshProcessList()
  }
})

/** 初始化 */
onMounted(() => {
  getList()
})
</script>

<style lang="scss" scoped>
.flow-icon {
  display: flex;
  width: 32px;
  height: 32px;
  margin-right: 10px;
  background-color: var(--el-color-primary);
  border-radius: 0.25rem;
  align-items: center;
  justify-content: center;
}

.category-item {
  display: flex;
  align-items: center;
  padding: 10px;
  font-size: 14px;
  cursor: pointer;
  border-radius: 6px;
  color: var(--el-text-color-primary);

  &.is-active {
    color: var(--el-color-primary);
    background: var(--el-color-primary-light-9);
    font-weight: 600;
  }
}

.process-definition-container::before {
  position: absolute;
  left: 20.8%;
  height: 100%;
  border-left: 1px solid #e6e6e6;
  content: '';
}

:deep() {
  .definition-item-card {
    .el-card__body {
      padding: 14px;
    }
  }
}
</style>
