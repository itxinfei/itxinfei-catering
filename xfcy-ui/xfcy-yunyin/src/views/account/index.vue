<template>
  <div class="dashboard-container">
    <HeadLable :title="'挂账管理'" />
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
        <el-button
          type="primary"
          size="small"
          @click="addAccount('add')"
        >
          +添加挂账
        </el-button>
      </div>
      <el-table
        :data="tableData"
        stripe
        class="tableBox"
      >
        <el-table-column
          prop="creditType"
          label="挂账类型"
          width="110"
        >
          <template #default="{ row }">
            {{ row.creditType == '1' ? '公司' : '个人' }}
          </template>
        </el-table-column>
        <el-table-column
          prop="companyName"
          label="挂账公司"
          align="center"
        >
          <template #default="{ row }">
            {{ row.companyName || '--' }}
          </template>
        </el-table-column>
        <el-table-column label="挂账人">
          <template #default="{ row }">
            <div v-if="row.creditType == '1'">
              <div v-for="(it, index) in row.users">
                {{ it.userName || '--' }}
              </div>
            </div>
            <div v-if="row.creditType == '2'">
              {{ row.userName || '--' }}
            </div>
          </template>
        </el-table-column>
        <el-table-column label="挂账电话">
          <template #default="{ row }">
            <div v-if="row.creditType == '1'">
              <div v-for="(it, index) in row.users">
                {{ it.phone || '--' }}
              </div>
            </div>
            <div v-if="row.creditType == '2'">
              {{ row.phone || '--' }}
            </div>
          </template>
        </el-table-column>
        <el-table-column
          prop="creditAmount"
          label="欠款金额"
        >
          <template #default="{ row }">
            {{ row.creditAmount / 100 }}
          </template>
        </el-table-column>
        <el-table-column
          prop="status"
          label="状态"
        >
          <template #default="{ row }">
            {{ row.status == '0' ? '停用' : '有效' }}
          </template>
        </el-table-column>
        <el-table-column
          prop="address"
          label="操作"
          width="180"
          align="center"
        >
          <template #default="{ row }">
            <el-button
              type="primary"
              link
              size="small"
              @click="addAccount(row.creditId)"
            >
              修改
            </el-button>
            <el-button
              type="primary"
              link
              size="small"
              @click="stopHandle(row)"
            >
              {{ row.status == '1' ? '停用' : '启用' }}
            </el-button>
            <el-button
              type="primary"
              link
              size="small"
              @click="() => router.push({ path: '/accounts/repayment', query: { id: row.creditId } })"
            >
              还款
            </el-button>
            <el-button
              type="primary"
              link
              size="small"
              @click="() => router.push({ path: '/accounts/order', query: { id: row.creditId } })"
            >
              订单明细
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination
        v-if="counts >= 10"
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
import { getAccountList, accountStatus, delAccount } from '@/api/account'

const router = useRouter()

const input = ref('')
const counts = ref(0)
const page = ref(1)
const pageSize = ref(10)
const tableData = ref<any[]>([])
const creditId = ref('')
const status = ref('')

const init = async () => {
  await getAccountList({ page: page.value, pageSize: pageSize.value, name: input.value || undefined }).then((res) => {
    const { data } = res.data
    tableData.value = data.items
    counts.value = Number(data.counts)
  }).catch((err) => {
    ElMessage.error('请求出错了：' + err)
  })
}

// 添加
const addAccount = (st: string | any) => {
  if (st === 'add') {
    router.push({ path: '/accounts/add' })
  } else {
    creditId.value = st
    router.push({ path: '/accounts/add', query: { id: st } })
  }
}

// 删除
const deleteHandle = (id: any) => {
  ElMessageBox.confirm('此操作将永久删除该挂账, 是否继续?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    delAccount({ id: creditId.value }).then(() => {
      ElMessage.success('删除成功！')
      init()
    }).catch((err) => {
      ElMessage.error('请求出错了：' + err)
    })
  })
}

// 停用
const stopHandle = (row: any) => {
  creditId.value = row.creditId
  status.value = row.status
  ElMessageBox.confirm('确认修改该挂账人账号?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    accountStatus({ id: creditId.value, status: status.value == '0' ? 1 : 0 }).then(() => {
      ElMessage.success('该门店已停业！')
      init()
    }).catch((err) => {
      ElMessage.error('请求出错了：' + err)
    })
  })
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
