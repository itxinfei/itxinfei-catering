<template>
  <div class="dashboard-container">
    <HeadLable :title="'分类管理'" />
    <div
      class="tableBar"
      style="display: inline-block"
    >
      <el-button
        type="primary"
        size="small"
        class="continue"
        @click="addClass('class')"
      >
        + 新增菜品分类
      </el-button>
      <el-button
        type="primary"
        size="small"
        @click="addClass('meal')"
      >
        + 新增套餐分类
      </el-button>
    </div>
    <el-table
      :data="tableData"
      stripe
      class="tableBox"
    >
      <el-table-column
        prop="name"
        label="分类名称"
      />
      <el-table-column
        prop="type"
        label="分类类型"
      >
        <template #default="{ row }">
          <span>{{ row.type == '1' ? '菜品分类': '套餐分类' }}</span>
        </template>
      </el-table-column>
      <el-table-column
        prop="lastUpdateTime"
        label="操作时间"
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
            @click="editHandle(row)"
          >
            修改
          </el-button>
          <el-button
            type="primary"
            link
            size="small"
            @click="deleteHandle(row.categoryId)"
          >
            删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination
      class="pageList"
      :page-sizes="[10, 20, 30, 40]"
      :page-size="pageSize"
      layout="total, sizes, prev, pager, next, jumper"
      :total="counts"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    />
    <el-dialog
      :title="classData.title"
      v-model="classData.dialogVisible"
      width="30%"
      :before-close="handleClose"
    >
      <el-form
        :inline="true"
        class="demo-form-inline"
      >
        <el-form-item label="分类名称：">
          <el-input
            v-model="classData.categoryName"
            size="small"
            placeholder="请输入分类名称"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button
          size="small"
          @click="classData.dialogVisible = false"
        >取 消</el-button>
        <el-button
          type="primary"
          size="small"
          @click="submitForm()"
        >确 定</el-button>
        <el-button
          v-if="action !== 'edit'"
          type="primary"
          size="small"
          class="continue"
          @click="submitForm('go')"
        > 保存并继续添加 </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import HeadLable from '@/components/HeadLable/index.vue'
import { getClassList, addCategory, editCategory, delCategory } from '@/api/category'

const action = ref('')
const counts = ref(0)
const page = ref(1)
const pageSize = ref(10)
const tableData = ref<any[]>([])
const type = ref<number | string>('')
const classData = reactive({
  title: '添加菜品分类',
  dialogVisible: false,
  categoryId: '',
  categoryName: ''
})

// 初始化信息
const init = async () => {
  await getClassList({ page: page.value, pageSize: pageSize.value }).then((res) => {
    const { data } = res.data
    tableData.value = data.items
    counts.value = Number(data.counts)
  }).catch((err) => {
    ElMessage.error('请求出错了：' + err)
  })
}

// 添加
const addClass = (st: any) => {
  if (st === 'class') {
    classData.title = '新增菜品分类'
    type.value = 1
  } else {
    classData.title = '新增套餐分类'
    type.value = 2
  }
  action.value = 'add'
  classData.categoryName = ''
  classData.dialogVisible = true
}

// 修改
const editHandle = (dat: any) => {
  classData.title = '修改分类'
  action.value = 'edit'
  classData.categoryName = dat.name
  classData.categoryId = dat.categoryId
  classData.dialogVisible = true
}

// 关闭弹窗
const handleClose = (_st: string) => {
  classData.dialogVisible = false
}

// 删除
const deleteHandle = (id: any) => {
  ElMessageBox.confirm('此操作将永久删除该文件, 是否继续?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    delCategory({ id }).then(() => {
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
    if (classData.categoryName) {
      addCategory({ categoryName: classData.categoryName, type: type.value }).then(() => {
        ElMessage.success('分类添加成功！')
        if (!st) {
          classData.dialogVisible = false
        }
        init()
      }).catch((err) => {
        ElMessage.error('请求出错了：' + err)
      })
    } else {
      ElMessage.error('请输入分类名称')
    }
  } else if (classData.categoryName) {
    editCategory({ id: classData.categoryId, categoryName: classData.categoryName }).then(() => {
      ElMessage.success('分类修改成功！')
      classData.dialogVisible = false
      init()
    }).catch((err) => {
      ElMessage.error('请求出错了：' + err)
    })
  } else {
    ElMessage.error('请输入分类名称')
  }
}

// 分页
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
  .el-dialog__body {
    padding-bottom: 0px;
  }
</style>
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
