<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-catering
  描述：订单详情页（class component 迁 script setup；slot-scope 迁 v-slot）
-->
<template>
  <div class="dashboard-container">
    <HeadLable :title="'订单详情'"/>
    <div class="container">
      <div class="tableBar">
        <div></div>
        <el-button type="primary" size="small"> 下载报表 </el-button>
      </div>
      <el-table :data="tableData" stripe class="tableBox">
        <el-table-column prop="orderId" label="订单号" align="center" width="175"></el-table-column>
        <el-table-column prop="userName" label="挂账人" align="center"></el-table-column>
        <el-table-column prop="creditType" label="挂账类型" >
          <template v-slot:default="scope">
            {{scope.row.creditType == '1' ? '公司' : '个人'}}
          </template>
        </el-table-column>
        <el-table-column label="挂账公司" >
          <template v-slot:default="scope">{{scope.row.companyName || '--'}}</template>
        </el-table-column>
        <el-table-column prop="creditAmount" label="订单金额" width="110">
          <template v-slot:default="scope">
            {{scope.row.orderAmount/100}}
          </template>
        </el-table-column>
        <el-table-column prop="receivableAmount" label="应收金额" width="110">
          <template v-slot:default="scope">
            {{scope.row.creditAmount/100}}
          </template>
        </el-table-column>
        <el-table-column prop="creditAmount" label="挂账金额" width="110">
          <template v-slot:default="scope">
            {{scope.row.creditAmount/100}}
          </template>
        </el-table-column>
        <el-table-column prop="lastUpdateTime" label="挂账时间" width="165"></el-table-column>
      </el-table>
      <el-pagination
        v-if="counts >= 0"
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
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import HeadLable from '@/components/HeadLable/index.vue'
import { getOrderList } from '@/api/account'

const route = useRoute()
const input = ref<any>('')
const counts = ref<number>(0)
const page = ref<number>(1)
const pageSize = ref<number>(10)
const tableData = ref<any[]>([])

const init = async () => {
  await getOrderList({ page: page.value, pageSize: pageSize.value, id: route.query.id }).then((res) => {
    const { data } = res.data
    tableData.value = data.items
    counts.value = Number(data.counts)
  }).catch((err) => {
    ElMessage.error('请求出错了：' + err)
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

onMounted(() => {
  init()
})
</script>

<style lang="scss">
/* ds-allow-hardcode:start 2021 存量样式债，token 化专项另清 */
  .el-table-column--selection .cell{
    padding-left: 10px;
  }
/* ds-allow-hardcode:end */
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
