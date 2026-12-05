<template>
  <div class="dashboard-container">
    <HeadLable :title="'区域管理'" />
    <div class="container">
      <div class="tableBar">
        <div />
        <el-button
          type="primary"
          size="small"
          @click="addHandle"
        >
          +添加区域
        </el-button>
      </div>
      <el-table
        :data="tableData"
        stripe
        class="tableBox"
      >
        <el-table-column
          prop="areaName"
          label="区域名称"
          align="center"
        />
        <el-table-column
          label="操作"
          align="center"
        >
          <template #default="{ row }">
            <el-button
              type="primary"
              link
              size="small"
              @click="editHandle(row)"
            >
              修改
            </el-button>
            <el-button
              type="primary"
              link
              size="small"
              @click="deleteHandle(row.areaId)"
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
    <el-dialog
      :title="areaData.title"
      v-model="areaData.dialogVisible"
      width="30%"
      :before-close="handleClose"
    >
      <el-form
        :inline="true"
        class="demo-form-inline"
      >
        <el-form-item label="区域名称：">
          <el-input
            v-model="areaData.areaName"
            size="small"
            placeholder="请输入区域名称"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button
          size="small"
          @click="areaData.dialogVisible = false"
        >取 消</el-button>
        <el-button
          type="primary"
          size="small"
          @click="submitForm()"
        >确 定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import HeadLable from '@/components/HeadLable/index.vue'
import { getAreaList, addArea, editArea, delArea } from '@/api/table'

const input = ref('')
const counts = ref(0)
const page = ref(1)
const pageSize = ref(10)
const tableData = ref<any[]>([])
const action = ref('')
const delAreaId = ref('')
const areaData = reactive({
  title: '添加区域',
  dialogVisible: false,
  areaName: '',
  areaId: ''
})

const init = async () => {
  await getAreaList({ page: page.value, pageSize: pageSize.value, name: input.value || undefined }).then((res) => {
    const { data } = res.data
    tableData.value = data.items
    counts.value = Number(data.counts)
  }).catch((err) => {
    ElMessage.error('请求出错了：' + err)
  })
}

// 关闭弹窗
const handleClose = (_st: string) => {
  areaData.dialogVisible = false
}

// 添加
const addHandle = () => {
  action.value = 'add'
  areaData.dialogVisible = true
}

// 修改
const editHandle = (dat: any) => {
  areaData.title = '修改分类'
  action.value = 'edit'
  areaData.areaName = dat.areaName
  areaData.areaId = dat.areaId
  areaData.dialogVisible = true
}

// 删除
const deleteHandle = (areaId: any) => {
  delAreaId.value = areaId
  ElMessageBox.confirm('此操作将永久删除该桌台, 是否继续?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    delArea({ id: delAreaId.value }).then(() => {
      ElMessage.success('删除成功！')
      init()
    }).catch((err) => {
      ElMessage.error('请求出错了：' + err)
    })
  })
}

// 数据提交
const submitForm = (st?: any) => {
  if (action.value === 'add') {
    if (areaData.areaName) {
      addArea({ name: areaData.areaName }).then(() => {
        ElMessage.success('区域添加成功！')
        if (!st) {
          areaData.dialogVisible = false
        }
        init()
      }).catch((err) => {
        ElMessage.error('请求出错了：' + err)
      })
    } else {
      ElMessage.error('请输入区域名称')
    }
  } else if (areaData.areaName) {
    editArea({ id: areaData.areaId, name: areaData.areaName }).then(() => {
      ElMessage.success('区域修改成功！')
      areaData.dialogVisible = false
      init()
    }).catch((err) => {
      ElMessage.error('请求出错了：' + err)
    })
  } else {
    ElMessage.error('请输入分类名称')
  }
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
