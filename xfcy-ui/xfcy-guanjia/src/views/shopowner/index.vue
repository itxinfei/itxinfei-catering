<template>
  <div class="dashboard-container">
    <HeadLable :title="'店长管理'" />
    <div class="container">
      <div class="tableBar">
        <el-input
          v-model="input"
          placeholder="请输入内容"
          style="width: 250px"
          size="small"
          clearable
          @keyup.enter="searchHandle"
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
          @click="addShopowner('add')"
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
          prop="storeManagerName"
          label="店长姓名"
          width="160"
        />
        <el-table-column
          prop="storeManagerPhone"
          label="联系方式"
          width="160"
        />
        <el-table-column label="所属店面">
          <template #default="{ row }">
            <span
              v-for="(item, index) in row.stores"
              :key="index"
            >{{ item.storeName }}、</span>
          </template>
        </el-table-column>
        <el-table-column
          prop="status"
          label="账号状态"
          width="160"
        >
          <template #default="{ row }">
            <span>{{ row.status == '0' ? '停业' : '正常' }}</span>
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
              @click="addShopowner(row)"
            >
              编辑
            </el-button>
            <el-button
              type="primary"
              link
              size="small"
              @click="stopHandle(row)"
            >
              暂停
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
import { getShopOwner, stopShopOwner, delShopOwner } from '@/api/brand'

const router = useRouter()

const input = ref('')
const counts = ref(0)
const page = ref(1)
const pageSize = ref(10)
const tableData = ref<any[]>([])
const id = ref('')
const status = ref('')

const init = async () => {
  await getShopOwner({ page: page.value, pageSize: pageSize.value, criteria: input.value || undefined }).then((res) => {
    const { data } = res.data
    tableData.value = data.items
    counts.value = Number(data.counts)
  }).catch((err) => {
    ElMessage.error('请求出错了：' + err)
  })
}

// 搜索
const searchHandle = () => {
  if (!input.value) {
    return
  }
  init()
}

// 添加
const addShopowner = (st: string | any) => {
  if (st === 'add') {
    router.push({ path: '/shopowner/addShopowner' })
  } else {
    router.push({ path: '/shopowner/addShopowner', query: { id: st.storeManagerId } })
  }
}

// 删除
const deleteHandle = (row: any) => {
  id.value = row.storeManagerId
  ElMessageBox.confirm('确认删除该店长?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    delShopOwner({ id: id.value }).then(() => {
      ElMessage.success('删除成功！')
      init()
    }).catch((err) => {
      ElMessage.error('请求出错了：' + err)
    })
  })
}

// 暂停
const stopHandle = (row: any) => {
  id.value = row.storeManagerId
  status.value = (row.status == 1 ? 0 : 1) as any
  ElMessageBox.confirm('确认更改该店长账号状态?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    stopShopOwner({ id: id.value, status: status.value }).then(() => {
      ElMessage.success('该店长账号状态已被更改成功！')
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
