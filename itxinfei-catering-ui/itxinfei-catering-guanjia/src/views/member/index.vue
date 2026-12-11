<template>
  <div class="dashboard-container">
    <HeadLable :title="'员工管理'" />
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
          @click="addMemberHandle('add')"
        >
          +添加员工
        </el-button>
      </div>
      <el-table
        :data="tableData"
        stripe
        class="tableBox"
      >
        <el-table-column
          prop="staffName"
          label="员工姓名"
        />
        <el-table-column
          prop="phone"
          label="账号"
        />
        <el-table-column
          prop="phone"
          label="手机号"
        />
        <el-table-column label="账号状态">
          <template #default="{ row }">
            {{ row.status == '0' ? '已禁用' : '正常' }}
          </template>
        </el-table-column>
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
              @click="addMemberHandle(row.staffId)"
            >
              编辑
            </el-button>
            <el-button
              type="primary"
              link
              size="small"
              @click="statusHandle(row)"
            >
              {{ row.status == '1' ? '禁用' : '启用' }}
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
import { getMemberList, memberStatus } from '@/api/member'

const router = useRouter()

const input = ref('')
const counts = ref(0)
const page = ref(1)
const pageSize = ref(10)
const tableData = ref<any[]>([])
const id = ref('')
const status = ref('')

const init = async () => {
  await getMemberList({ page: page.value, pageSize: pageSize.value, name: input.value || undefined }).then((res) => {
    const { data } = res.data
    tableData.value = data.items
    counts.value = Number(data.counts)
  }).catch((err) => {
    ElMessage.error('请求出错了：' + err)
  })
}

// 添加
const addMemberHandle = (st: string) => {
  if (st === 'add') {
    router.push({ path: '/member/add' })
  } else {
    router.push({ path: '/member/add', query: { id: st } })
  }
}

// 状态修改
const statusHandle = (row: any) => {
  id.value = row.staffId
  status.value = row.status
  ElMessageBox.confirm('确认调整该账号的状态?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    memberStatus({ id: id.value, status: status.value == '0' ? 1 : 0 }).then(() => {
      ElMessage.success('账号状态更改成功！')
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
