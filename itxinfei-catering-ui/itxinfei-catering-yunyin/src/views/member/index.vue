<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-catering
  描述：账号管理列表页（class component 迁 script setup；moment 迁 dayjs；slot-scope 迁 v-slot）
-->
<template>
  <div class="dashboard-container">
    <HeadLable :title="'账号管理'"/>
    <div class="container">
      <div class="tableBar">
        <el-input placeholder="请输入企业关键词" style="width: 250px" <!-- ds-allow-hardcode inline legacy --> size="small" v-model="input" clearable>
          <template #prefix>
            <i class="el-input__icon el-icon-search" style="cursor: pointer" <!-- ds-allow-hardcode inline legacy --> @click="init"></i>
          </template>
        </el-input>
        <el-button type="primary" @click="addMemberHandle('add')" size="small"> +新增账号 </el-button>
      </div>
      <el-table :data="tableData" stripe class="tableBox">
        <el-table-column prop="enterpriseId" label="ID"></el-table-column>
        <el-table-column prop="enterpriseName" label="企业名称"></el-table-column>
        <el-table-column prop="shopId" label="商户号"></el-table-column>
        <el-table-column prop="phone" label="账号" width="113"></el-table-column>
        <el-table-column prop="applicant" label="申请人"></el-table-column>
        <el-table-column prop="phone" label="手机号" width="113"></el-table-column>
        <el-table-column prop="applicationTime" label="申请日期">
          <template v-slot:default="scope">
            {{ formatMoment(scope.row.applicationTime) }}
          </template>
        </el-table-column>
        <el-table-column prop="expireTime" label="到期日期">
          <template v-slot:default="scope">
            {{ formatMoment(scope.row.applicationTime) }}
          </template>
        </el-table-column>
        <el-table-column label="账号状态">
          <template v-slot:default="scope">
            <span v-if="scope.row.status == 0">试用中</span>
            <span v-if="scope.row.status == -1">已停用</span>
            <span v-if="scope.row.status == 1">正式</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="160" align="center">
          <template v-slot:default="scope">
            <el-button type="text" size="small" @click="addMemberHandle(scope.row.enterpriseId)">编辑</el-button>
            <el-button type="text" size="small" @click="statusHandle(scope.row)">{{ scope.row.status == '-1' ? '启用' : '禁用' }}</el-button>
            <el-button type="text" size="small" @click="rePassword(scope.row.enterpriseId)">重置密码</el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination
        v-if="counts > 10"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        class="pageList"
        :page-sizes="[10, 20, 30, 40]"
        :page-size="page"
        layout="total, sizes, prev, pager, next, jumper"
        :total="counts">
      </el-pagination>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import dayjs from 'dayjs'
import HeadLable from '@/components/HeadLable/index.vue'
import { getMemberList, rePassword as rePasswordApi, memberOpen, memberClose } from '@/api/member'

const router = useRouter()
const input = ref<any>('')
const counts = ref<number>(0)
const page = ref<number>(1)
const pageSize = ref<number>(10)
const tableData = ref<any[]>([])

const formatMoment = (dat: any) => {
  return dayjs(dat).format('YYYY-MM-DD HH:mm:ss')
}

onMounted(async () => {
  await init()
})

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

// 重置密码
const rePassword = (id: string) => {
  rePasswordApi({ id }).then(() => {
    ElMessage.success('密码重置短信已发送，请注意查收')
  }).catch((err) => {
    ElMessage.error('请求出错了：' + err)
  })
}

// 状态修改
let changeRow: any = null
const statusHandle = (row: object) => {
  changeRow = row
  ElMessageBox.confirm('确认调整该账号的状态?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    if (changeRow.status == -1) {
      memberOpen({ id: changeRow.enterpriseId }).then(() => {
        ElMessage.success('账号已起用成功！')
        init()
      }).catch((err) => {
        ElMessage.error('请求出错了：' + err)
      })
    } else {
      memberClose({ id: changeRow.enterpriseId }).then(() => {
        ElMessage.success('账号已禁用成功！')
        init()
      }).catch((err) => {
        ElMessage.error('请求出错了：' + err)
      })
    }
  })
}

const handleSizeChange = (val: any) => {
  pageSize.value = val
  init()
}

const handleCurrentChange = (val: any) => {
  page.value = val
  init()
}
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
