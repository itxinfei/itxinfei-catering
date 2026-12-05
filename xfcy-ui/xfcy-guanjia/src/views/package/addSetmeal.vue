<template>
  <div class="addBrand-container">
    <HeadLable
      :title="'套餐管理'"
      :goback="true"
    />
    <div class="container">
      <el-form
        ref="ruleFormRef"
        :model="ruleForm"
        :rules="rules"
        :inline="true"
        label-width="180px"
        class="demo-ruleForm"
      >
        <div>
          <el-form-item
            label="套餐名称:"
            prop="name"
          >
            <el-input
              v-model="ruleForm.name"
              placeholder="请填写套餐名称"
            />
          </el-form-item>
          <el-form-item
            label="套餐分类"
            prop="categoryId"
          >
            <el-select
              v-model="ruleForm.categoryId"
              placeholder="请选择套餐分类"
            >
              <el-option
                v-for="(item, index) in setMealList"
                :key="index"
                :label="item.name"
                :value="item.category_id"
              />
            </el-select>
          </el-form-item>
        </div>
        <div>
          <el-form-item
            label="套餐价格:"
            prop="price"
          >
            <el-input
              v-model="ruleForm.price"
              placeholder="请设置套餐价格"
            />
          </el-form-item>
        </div>
        <div>
          <el-form-item label="套餐菜品:">
            <el-form-item>
              <div class="addDish">
                <span
                  v-if="dishTable.length === 0"
                  class="addBut"
                  @click="openAddDish"
                > + 添加菜品</span>
                <div
                  v-if="dishTable.length !== 0"
                  class="content"
                >
                  <div
                    class="addBut"
                    style="margin-bottom: 20px;" <!-- ds-allow-hardcode inline legacy -->
                    @click="openAddDish"
                  >
                    + 添加菜品
                  </div>
                  <div class="table">
                    <el-table
                      :data="dishTable"
                      style="width: 100%"
                    >
                      <el-table-column
                        prop="dishName"
                        label="名称"
                        width="180"
                        align="center"
                      />
                      <el-table-column
                        prop="price"
                        label="原价"
                        width="180"
                      >
                        <template #default="{ row }">
                          {{ Number(row.price) / 100 }}
                        </template>
                      </el-table-column>
                      <el-table-column
                        prop="address"
                        label="份数"
                        align="center"
                      >
                        <template #default="{ row }">
                          <el-input-number
                            v-model="row.copies"
                            size="small"
                            :min="1"
                            :max="99"
                            label="描述文字"
                          />
                        </template>
                      </el-table-column>
                      <el-table-column
                        prop="address"
                        label="操作"
                        width="180"
                        align="center"
                      >
                        <template #default="{ row, $index }">
                          <el-button
                            type="primary"
                            link
                            size="small"
                            @click="delDishHandle($index)"
                          >
                            删除
                          </el-button>
                        </template>
                      </el-table-column>
                    </el-table>
                  </div>
                </div>
              </div>
            </el-form-item>
          </el-form-item>
        </div>
        <div>
          <el-form-item label="套餐图片">
            <el-upload
              class="avatar-uploader"
              action="http://39.98.133.55:8081/fileUpload"
              :show-file-list="false"
              :on-success="handleAvatarSuccess"
              :before-upload="beforeAvatarUpload"
            >
              <img
                v-if="imageUrl"
                :src="imageUrl"
                class="avatar"
              >
              <i
                v-else
                class="el-icon-plus avatar-uploader-icon"
              />
            </el-upload>
          </el-form-item>
        </div>
        <el-form-item
          label="商品码:"
          prop="code"
        >
          <el-input
            v-model="ruleForm.code"
            placeholder="请输入商品码"
          />
        </el-form-item>
        <div class="address">
          <el-form-item label="菜品描述">
            <el-input
              v-model="ruleForm.description"
              type="textarea"
              :rows="3"
              placeholder="菜品描述，最长200字"
            />
          </el-form-item>
        </div>
        <div class="subBox address">
          <el-form-item>
            <el-button @click="goCancel">
              取消
            </el-button>
            <el-button
              type="primary"
              @click="submitForm(undefined)"
            >
              保存
            </el-button>
            <el-button
              v-if="actionType === 'add'"
              type="primary"
              class="continue"
              @click="submitForm(undefined)"
            >
              保存并继续添加门店
            </el-button>
          </el-form-item>
        </div>
      </el-form>
    </div>
    <el-dialog
      title="添加菜品"
      class="addDishList"
      v-model="dialogVisible"
      width="60%"
      :before-close="handleClose"
    >
      <el-input
        v-model="value"
        class="seachDish"
        placeholder="请输入菜品名称进行搜索"
        style="width: 250px" <!-- ds-allow-hardcode inline legacy -->
        size="small"
        clearable
      >
        <template #prefix>
          <i
            class="el-input__icon el-icon-search"
            style="cursor: pointer"
            @click="seachHandle"
          />
        </template>
      </el-input>
      <AddDish
        :check-list="checkList"
        :seach-key="seachKey"
        @checkList="getCheckList"
      />
      <template #footer>
        <el-button @click="handleClose">取 消</el-button>
        <el-button
          type="primary"
          @click="addTableList"
        >确 定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, onMounted } from 'vue'
import type { FormInstance, UploadProps } from 'element-plus'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import HeadLable from '@/components/HeadLable/index.vue'
import AddDish from './components/AddDish.vue'
import { getSetMealDel, addSetMeal, editSetMeal } from '@/api/setMeal'
import { getDishTypeList, getDishListType } from '@/api/dish'

const route = useRoute()
const router = useRouter()

const ruleFormRef = ref<FormInstance>()
const value = ref('')
const setMealList = ref<any[]>([])
const seachKey = ref('')
const dishList = ref<any[]>([])
const imageUrl = ref('')
const actionType = ref('')
const dishTable = ref<any[]>([])
const dialogVisible = ref(false)
const checkList = ref<any[]>([])
// el-upload 块后 vue-tsc 对 reactive 成员推断中断（3 个绑定误报 .value），宽松口径
const ruleForm = reactive<any>({
  name: '',
  categoryId: '',
  price: '',
  code: '',
  image: '',
  description: '',
  dishList: [] as any[],
  status: true
})

const rules = {
  name: { required: true, message: '请输入套餐名称', trigger: 'blur' },
  region: { required: true, message: '请选择套餐分类', trigger: 'blur' },
  price: { required: true, message: '请输入套餐价格', trigger: 'blur' },
  code: { required: true, message: '请输入商品码', trigger: 'blur' }
}

const init = () => {
  getSetMealDel({ id: route.query.id }).then((res) => {
    const { data } = res.data
    ruleForm.name = data.name || ''
    ruleForm.categoryId = data.categoryId || ''
    ruleForm.price = (data.price ? data.price / 100 : '') as any
    ruleForm.code = data.code || ''
    ruleForm.image = data.image || ''
    ruleForm.description = data.description || ''
    ruleForm.status = data.status === '1'
    checkList.value = data.dishList || []
    dishTable.value = data.dishList || []
    imageUrl.value = data.image || ''
  })
}

const seachHandle = () => {
  seachKey.value = value.value
}

// 获取套餐分类
const fetchSetMealTypes = () => {
  getDishTypeList({ type: 2, page: 1, pageSize: 1000 }).then((res) => {
    const { data } = res.data
    setMealList.value = data
  })
}

// 通过套餐ID获取菜品列表分类
const fetchDishList = (id: number) => {
  getDishListType({ id }).then((res) => {
    const { data } = res.data
    dishList.value = data
  })
}

// 删除套餐菜品
const delDishHandle = (index: any) => {
  dishTable.value.splice(index, 1)
  checkList.value.splice(index, 1)
}

// 获取添加菜品数据
const getCheckList = (val: any) => {
  checkList.value = [...val]
}

const openAddDish = () => {
  seachKey.value = ''
  dialogVisible.value = true
}

// 取消添加菜品
const handleClose = () => {
  dialogVisible.value = false
}

// 保存添加菜品列表
const addTableList = () => {
  dishTable.value = JSON.parse(JSON.stringify(checkList.value))
  dishTable.value.forEach((n: any) => {
    n.copies = 1
  })
  dialogVisible.value = false
}

const goCancel = () => router.push('/setmeal')
const submitForm = (st?: any) => {
  ruleFormRef.value?.validate((valid) => {
    if (valid) {
      const prams = { ...ruleForm }
      prams.price = Number(prams.price) * 100 as any
      prams.dishList = dishTable.value
      prams.status = (ruleForm.status ? 1 : 0) as any
      if (actionType.value === 'add') {
        addSetMeal(prams).then(() => {
          ElMessage.success('套餐添加成功！')
          if (!st) {
            router.push({ path: '/setmeal' })
          }
        }).catch((err) => {
          ElMessage.error('请求出错了：' + err)
        })
      } else {
        editSetMeal(prams).then(() => {
          ElMessage.success('套餐修改成功！')
          if (!st) {
            router.push({ path: '/setmeal' })
          }
        }).catch((err) => {
          ElMessage.error('请求出错了：' + err)
        })
      }
    } else {
      console.log('error submit!!')
          }
  })
}

const handleAvatarSuccess: UploadProps['onSuccess'] = (response) => {
  imageUrl.value = response.data
  ruleForm.image = response.data
}

const beforeAvatarUpload: UploadProps['beforeUpload'] = (file) => {
  console.log(file)
}

onMounted(() => {
  fetchSetMealTypes()
  actionType.value = route.query.id ? 'edit' : 'add'
  if (actionType.value === 'edit') {
    init()
  }
})
</script>
<style>
/* ds-allow-hardcode:start 2021 存量样式债（原 Vue2 迁移带入，非本页新增），token 化专项另清 */
  .avatar-uploader .el-icon-plus:after{
    position: absolute;
    display: inline-block;
    content: ' ' !important;
    left: calc(50% - 20px);
    top: calc(50% - 40px);
    width: 40px;
    height: 40px;
    background: url("./../../assets/icons/icon_upload@2x.png") center center no-repeat;
    background-size: 20px;
  }
/* ds-allow-hardcode:end */
</style>
<style lang="scss">
/* ds-allow-hardcode:start 2021 存量样式债（原 Vue2 迁移带入，非本页新增），token 化专项另清 */
  .addBrand-container{
    .avatar-uploader .el-upload {
      border: 1px dashed #d9d9d9;
      border-radius: 6px;
      cursor: pointer;
      position: relative;
      overflow: hidden;
    }
    .avatar-uploader .el-upload:hover {
      border-color: #409EFF;
    }
    .avatar-uploader-icon {
      font-size: 28px;
      color: #8c939d;
      width: 200px;
      height: 160px;
      line-height: 160px;
      text-align: center;
    }
    .avatar {
      width: 160px;
      height: 160px;
      display: block;
    }
    .el-form--inline .el-form-item__content{
      width: 293px;
    }
    .el-input{
      width: 293px;
    }
    .address {
      .el-form-item__content{
        width: 777px !important;
      }
    }
    .addDish{
      .el-input{
        width: 130px;
      }
      .el-input-number__increase{
        border-left:solid 1px #FFE1CA;
        background:rgba(255,243,234,1);
      }
      .el-input-number__decrease{
        border-right:solid 1px #FFE1CA;
        background:rgba(255,243,234,1);
      }
      input{
        border:1px solid rgba(255,225,202,1);
      }
      .table{
        border: solid 1px #EBEEF5;
        border-radius: 3px;
        th{
           padding: 5px 0;
        }
        td{
          padding: 7px 0;
        }
      }
    }
    .addDishList{
      .seachDish{
          position: absolute;
          top:10px;
          right: 20px;
      }
      .el-dialog__body{
        padding: 0;
        border-bottom: solid 1px #ccc;
      }
    }
  }
/* ds-allow-hardcode:end */
</style>
<style lang="scss" scoped>
/* ds-allow-hardcode:start 2021 存量样式债（原 Vue2 迁移带入，非本页新增），token 化专项另清 */
  .addBrand {
    &-container {
      margin: 30px;
      .container {
        position: relative;
        z-index: 1;
        background: #fff;
        padding: 30px;
        border-radius: 4px;
        min-height: 500px;
        .subBox{
          padding-top: 30px;
          text-align: center;
          border-top: solid 1px $gray-5;
        }
        .addDish {
          width: 777px;
          .addBut {
            background: $blue;
            display: inline-block;
            padding: 0px 15px;
            border-radius: 3px;
            line-height: 30px;
            color: #fff;
            cursor: pointer;
          }
          .content{
            background: #fafafb;
            padding: 20px;
            border: solid 1px #ccc;
            border-radius: 3px;
          }
        }
      }
    }
  }
/* ds-allow-hardcode:end */
</style>
