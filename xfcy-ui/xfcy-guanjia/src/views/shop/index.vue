<template>
  <div class="dashboard-container">
    <HeadLable :title="'门店管理'" />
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
              @click="searchHandle"
            />
          </template>
        </el-input>
        <el-button
          type="primary"
          size="small"
          @click="addShop('add')"
        >
          添加
        </el-button>
      </div>
      <el-table
        :data="tableData"
        stripe
        class="tableBox"
      >
        <el-table-column
          prop="storeName"
          label="店长名"
          width="120"
        />
        <el-table-column
          prop="brand.brandName"
          label="所属品牌"
          width="110"
        />
        <el-table-column
          prop="brand.category"
          label="所属业态"
          width="110"
        />
        <el-table-column
          prop="address"
          label="详细地址"
        />
        <el-table-column
          prop="contact"
          label="门店负责人"
        />
        <el-table-column
          prop="contactPhone"
          label="门店电话"
        />
        <el-table-column
          prop="status"
          label="门店状态"
        >
          <template #default="{ row }">
            {{ row.status == 1 ? '正常' : '停业' }}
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
              @click="stopHandle(row)"
            >
              {{ row.status == '1' ? '停业' : '开业' }}
            </el-button>
            <el-button
              type="primary"
              link
              size="small"
              @click="addShop(row)"
            >
              编辑
            </el-button>
            <el-button
              type="primary"
              link
              size="small"
              @click="deleteHandle(row)"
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
import { getShopList, seachShopList, stopShop, delShop } from '@/api/brand'

const router = useRouter()

const input = ref('')
const counts = ref(0)
const page = ref(1)
const pageSize = ref(10)
const tableData = ref<any[]>([])
const changeId = ref('')
const status = ref('')

const init = async () => {
  await getShopList({ page: page.value, pageSize: pageSize.value }).then((res) => {
    const { data } = res.data
    tableData.value = data.items
    counts.value = Number(data.counts)
  }).catch((err) => {
    ElMessage.error('请求出错了：' + err)
  })
}

// 搜索
const searchHandle = async () => {
  if (!input.value) {
    return
  }
  page.value = 1
  pageSize.value = 10
  await seachShopList({ page: page.value, pageSize: pageSize.value, name: input.value }).then((res) => {
    const { data } = res.data
    tableData.value = data.items
    counts.value = Number(data.counts)
  }).catch((err) => {
    ElMessage.error('请求出错了：' + err)
  })
}

// 添加
const addShop = (st: string | any) => {
  if (st === 'add') {
    router.push({ path: '/shop/add' })
  } else {
    router.push({ path: '/shop/add', query: { id: st.storeId } })
  }
}

// 删除
const deleteHandle = (row: any) => {
  changeId.value = row.storeId
  ElMessageBox.confirm('此操作将永久删除该文件, 是否继续?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    delShop({ id: changeId.value }).then(() => {
      ElMessage.success('删除成功！')
      init()
    }).catch((err) => {
      ElMessage.error('请求出错了：' + err)
    })
  })
}

// 停业
const stopHandle = (row: any) => {
  changeId.value = row.storeId
  status.value = (row.status == 1 ? 0 : 1) as any
  ElMessageBox.confirm('确认更改该门店营业状态?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    stopShop({ id: changeId.value, status: status.value }).then(() => {
      ElMessage.success('该门店已状态更新成功！')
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

    .container {
      background: #fff;
      position: relative;
      z-index: 1;
      padding: 30px 28px;
      border-radius: 4px;
      min-height: 500px;

      .tableBar {
        display: flex;
        margin-bottom: 20px;
        justify-content: space-between;
      }

      .tableBox {
        width: 100%;
        border: solid 2px $gray-5;
        border-radius: 2px;
      }

      .pageList {
        text-align: center;
        margin-top: 30px;
      }
    }
  }
}
</style>
