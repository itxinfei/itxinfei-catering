<template>
  <div class="dashboard-container">
    <HeadLable :title="'订单详情'" />
    <div class="container">
      <div class="tableBar">
        <div>
          <el-date-picker
            v-model="time"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            @change="init"
          />
        </div>
        <el-button
          type="primary"
          size="small"
          @click="download"
        >
          下载报表
        </el-button>
      </div>
      <el-table
        :data="tableData"
        stripe
        class="tableBox"
      >
        <el-table-column
          prop="orderId"
          label="订单号"
          align="center"
          width="175"
        />
        <el-table-column
          prop="userName"
          label="挂账人"
          align="center"
        />
        <el-table-column
          prop="creditType"
          label="挂账类型"
        >
          <template #default="{ row }">
            {{ row.creditType == '1' ? '公司' : '个人' }}
          </template>
        </el-table-column>
        <el-table-column label="挂账公司">
          <template #default="{ row }">
            {{ row.companyName || '--' }}
          </template>
        </el-table-column>
        <el-table-column
          prop="creditAmount"
          label="订单金额"
          width="110"
        >
          <template #default="{ row }">
            {{ row.orderAmount / 100 }}
          </template>
        </el-table-column>
        <el-table-column
          prop="receivableAmount"
          label="应收金额"
          width="110"
        >
          <template #default="{ row }">
            {{ row.creditAmount / 100 }}
          </template>
        </el-table-column>
        <el-table-column
          prop="creditAmount"
          label="挂账金额"
          width="110"
        >
          <template #default="{ row }">
            {{ row.creditAmount / 100 }}
          </template>
        </el-table-column>
        <el-table-column
          prop="lastUpdateTime"
          label="挂账时间"
          width="165"
        />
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
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import HeadLable from '@/components/HeadLable/index.vue'
import { getOrderList, getList } from '@/api/account'

const route = useRoute()

const input = ref('')
const counts = ref(0)
const page = ref(1)
const pageSize = ref(10)
const tableData = ref<any[]>([])
const time = ref<any[]>([])

const init = async () => {
  await getOrderList({ page: page.value, pageSize: pageSize.value, id: route.query.id }).then((res) => {
    const { data } = res.data
    tableData.value = data.items
    counts.value = Number(data.counts)
  }).catch((err) => {
    ElMessage.error('请求出错了：' + err)
  })
}

const download = () => {
  getList({ creditId: route.query.id, start: time.value[0], end: time.value[1] }).then((res) => {
    console.log(res)
  }).catch((err) => {
    ElMessage.error('请求出错了：' + err)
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
