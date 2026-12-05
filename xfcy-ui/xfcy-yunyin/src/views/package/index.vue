<template>
  <div class="dashboard-container">
    <HeadLable :title="'套餐管理'" />
    <div class="container">
      <div class="tableBar">
        <el-input
          v-model="input"
          placeholder="请输入内容"
          style="width: 250px"
          size="small"
          clearable
        >
          <template #prefix>
            <i
              class="el-input__icon el-icon-search"
              style="cursor: pointer"
              @click="init"
            />
          </template>
        </el-input>
        <div class="tableLab">
          <span @click="deleteHandle('')">批量删除</span>
          <span @click="statusHandle('1')">批量启售</span>
          <span
            style="border:none;"
            @click="statusHandle('0')"
          >批量停售</span>
          <el-button
            type="primary"
            size="small"
            @click="addSetMeal('add')"
          >
            +新建套餐
          </el-button>
        </div>
      </div>
      <el-table
        :data="tableData"
        stripe
        class="tableBox"
        @selection-change="handleSelectionChange"
      >
        <el-table-column
          type="selection"
          width="25"
        />
        <el-table-column
          prop="name"
          label="套餐名称"
        />
        <el-table-column
          prop="category.name"
          label="套餐分类"
          width="110"
        />
        <el-table-column
          prop="price"
          label="套餐价"
        >
          <template #default="{ row }">
            <span>￥{{ row.price / 100 }}</span>
          </template>
        </el-table-column>
        <el-table-column label="售卖状态">
          <template #default="{ row }">
            <span>{{ row.status == '0' ? '停售' : '启售' }}</span>
          </template>
        </el-table-column>
        <el-table-column
          prop="lastUpdateTime"
          label="最后操作时间"
        />
        <el-table-column
          label="操作"
          width="160"
          align="center"
        >
          <template #default="{ row }">
            <el-button
              type="primary"
              link
              size="small"
              @click="addSetMeal(row.id)"
            >
              修改
            </el-button>
            <el-button
              type="primary"
              link
              size="small"
              @click="statusHandle(row)"
            >
              {{ row.status == '0' ? '启售' : '停售' }}
            </el-button>
            <el-button
              type="primary"
              link
              size="small"
              @click="deleteHandle(row.id)"
            >
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination
        v-if="counts > 10"
        class="pageList"
        :page-sizes="[10, 20, 30, 40]"
        :page-size="pageSize"
        layout="total, sizes, prev, pager, next, jumper"
        :total="counts"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import HeadLable from '@/components/HeadLable/index.vue'
import { getSetMealList, setMealStatus, delSetMeal } from '@/api/setMeal'

const router = useRouter()

const input = ref('')
const counts = ref(0)
const page = ref(1)
const pageSize = ref(10)
const checkList = ref<any[]>([])
const tableData = ref<any[]>([])

const init = async () => {
  await getSetMealList({ page: page.value, pageSize: pageSize.value, name: input.value || undefined }).then((res) => {
    const { data } = res.data
    tableData.value = data.items
    counts.value = Number(data.counts)
  }).catch((err) => {
    ElMessage.error('请求出错了：' + err)
  })
}

// 添加更改
const addSetMeal = (st: string) => {
  if (st === 'add') {
    router.push({ path: '/setmeal/add' })
  } else {
    router.push({ path: '/setmeal/add', query: { id: st } })
  }
}

// 删除
const deleteHandle = (id: any) => {
  if (id) checkList.value = [id]
  ElMessageBox.confirm('确定删除该套餐?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    delSetMeal([...checkList.value]).then(() => {
      ElMessage.success('删除成功！')
      init()
    }).catch((err) => {
      ElMessage.error('请求出错了：' + err)
    })
  })
}

// 状态更改
const statusHandle = (row: any) => {
  const params: any = {}
  if (typeof row === 'string') {
    if (checkList.value.length === 0) {
      ElMessage.error('批量操作，请先勾选操作菜品！')
      return false
    }
    params.ids = checkList.value
    params.status = row
  } else {
    params.ids = [row.id]
    params.status = row.status ? '0' : '1'
  }

  ElMessageBox.confirm('确认更改该套餐状态?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    setMealStatus(params).then(() => {
      ElMessage.success('套餐状态已经更改成功！')
      init()
    }).catch((err) => {
      ElMessage.error('请求出错了：' + err)
    })
  })
}

// 全部操作
const handleSelectionChange = (val: any) => {
  const checkArr: any[] = []
  val.forEach((n: any) => {
    checkArr.push(n.id)
  })
  checkList.value = checkArr
}

const handleSizeChange = (val: number) => {
  pageSize.value = val
  init()
}

const handleCurrentChange = (val: number) => {
  page.value = val
  init()
}

onMounted(() => {
  init()
})
</script>
<style lang="scss">
  .el-table-column--selection .cell{
    padding-left: 10px;
  }
</style>
<style lang="scss" scoped>
  .dashboard {
    &-container {
      margin: 30px;
      .container{
        background: #fff;
        position: relative;
        z-index: 1;
        padding: 30px 28px;
        border-radius: 4px;
        min-height: 500px;
        .tableBar{
          display: flex;
          margin-bottom: 20px;
          justify-content: space-between;
          .tableLab{
            span{
              cursor: pointer;
              display: inline-block;
              font-size: 14px;
              padding: 0 10px;
              color: $gray-2;
              border-right: solid 1px $gray-4;
            }
          }
        }
        .tableBox{
          width: 100%;
          border: solid 2px $gray-5;
          border-radius: 2px;
        }
        .pageList{
          text-align: center;
          margin-top: 30px;
        }
      }
    }
  }
</style>
