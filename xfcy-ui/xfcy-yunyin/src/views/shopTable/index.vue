<template>
  <div class="dashboard-container">
    <HeadLable :title="'桌台管理'" />
    <div class="container">
      <div class="tableBar">
        <div>
          地区：
          <el-select
            v-model="seachId"
            size="small"
            placeholder="请选择"
            @change="init"
          >
            <el-option
              v-for="item in areaData"
              :key="item.value"
              :label="item.areaName"
              :value="item.areaId"
            />
          </el-select>
        </div>
        <el-button
          type="primary"
          size="small"
          @click="openAddTable"
        >
          +新建台桌
        </el-button>
      </div>
      <el-table
        :data="tableData"
        stripe
        class="tableBox"
      >
        <el-table-column
          prop="tableName"
          label="台桌名称"
        />
        <el-table-column
          prop="seatNumber"
          label="座位数"
        />
        <el-table-column
          prop="area.areaName"
          label="所属区域"
        />
        <el-table-column
          prop="address"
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
              @click="deleteHandle(row.tableId)"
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
      :title="tableDataes.title"
      v-model="tableDataes.dialogVisible"
      width="30%"
      :before-close="handleClose"
    >
      <el-form
        ref="tableFormRef"
        :inline="true"
        :model="tableDataes"
        :rules="rules"
        class="demo-form-inline"
        label-width="110px"
      >
        <el-form-item
          label="所属区域："
          prop="areaId"
        >
          <el-select
            v-model="tableDataes.areaId"
            size="small"
            placeholder="请选择"
            @change="init"
          >
            <el-option
              v-for="item in areaData"
              :key="item.value"
              :label="item.areaName"
              :value="item.areaId"
            />
          </el-select>
        </el-form-item>
        <el-form-item
          label="桌台名称："
          prop="name"
        >
          <el-input
            v-model="tableDataes.name"
            size="small"
            placeholder="不超过20个汉字"
          />
        </el-form-item>
        <el-form-item
          label="座位数："
          prop="seatNumber"
        >
          <el-input
            v-model="tableDataes.seatNumber"
            size="small"
            placeholder="请输入1-99"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button
          size="small"
          @click="tableDataes.dialogVisible = false"
        >取 消</el-button>
        <el-button
          type="primary"
          size="small"
          @click="submitForm"
        >确 定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, onMounted } from 'vue'
import type { FormInstance } from 'element-plus'
import { ElMessage, ElMessageBox } from 'element-plus'
import HeadLable from '@/components/HeadLable/index.vue'
import { getTableList, getAreaList, addTable, editTable, delTable } from '@/api/table'

const seachId = ref('')
const areaData = ref<any[]>([])
const counts = ref(0)
const page = ref(1)
const pageSize = ref(10)
const tableData = ref<any[]>([])
const action = ref('')
const tableFormRef = ref<FormInstance>()
const tableDataes = reactive({
  title: '添加桌台',
  dialogVisible: false,
  name: '',
  areaId: '',
  seatNumber: '',
  id: ''
})

const rules = {
  name: [
    { required: true, message: '请输入桌台名称', trigger: 'blur' }
  ],
  seatNumber: [
    { required: true, message: '请输入座位数', trigger: 'blur' }
  ],
  areaId: [
    { required: true, message: '请选择品牌区域', trigger: 'blur' }
  ]
}

const init = async () => {
  await getTableList({ areaId: seachId.value || 'all', page: page.value, pageSize: pageSize.value }).then((res) => {
    const { data } = res.data
    tableData.value = data.items
    counts.value = Number(data.counts)
  }).catch((err) => {
    ElMessage.error('请求桌台列表出错了：' + err)
  })
}

// 获取区域列表
const getAreaData = () => {
  getAreaList({ page: 1, pageSize: 1000 }).then((res) => {
    const { data } = res.data
    areaData.value = data.items
  }).catch((err) => {
    ElMessage.error('获取区域信息出错了：' + err)
  })
}

// 关闭弹窗
const handleClose = (_st: string) => {
  tableDataes.dialogVisible = false
}

// 添加
const openAddTable = () => {
  tableDataes.title = '添加桌台'
  action.value = 'add'
  tableDataes.areaId = ''
  tableDataes.name = ''
  tableDataes.seatNumber = ''
  tableDataes.dialogVisible = true
}

// 修改
const editHandle = (dat: any) => {
  tableDataes.title = '修改桌台'
  action.value = 'edit'
  tableDataes.areaId = dat.areaId
  tableDataes.name = dat.tableName
  tableDataes.seatNumber = dat.seatNumber
  tableDataes.id = dat.tableId
  tableDataes.dialogVisible = true
}

// 删除
const deleteHandle = (tableId: any) => {
  ElMessageBox.confirm('此操作将永久删除该桌台, 是否继续?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    delTable({ tableId }).then(() => {
      ElMessage.success('删除成功！')
      init()
    }).catch((err) => {
      ElMessage.error('请求出错了：' + err)
    })
  })
}

// 数据提交
const submitForm = () => {
  tableFormRef.value?.validate((valid) => {
    if (valid) {
      if (action.value === 'add') {
        const { areaId, name, seatNumber } = tableDataes
        addTable({ areaId, name, seatNumber: Number(seatNumber) }).then(() => {
          ElMessage.success('桌台添加成功！')
          tableDataes.dialogVisible = false
          init()
        }).catch((err) => {
          ElMessage.error('请求出错了：' + err)
        })
      } else {
        const { areaId, id, name, seatNumber } = tableDataes
        editTable({ areaId, name, seatNumber: Number(seatNumber) }).then(() => {
          ElMessage.success('桌台修改成功！')
          tableDataes.dialogVisible = false
          init()
        }).catch((err) => {
          ElMessage.error('请求出错了：' + err)
        })
      }
    } else {
      console.log('error submit!!')
          }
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
  getAreaData()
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
