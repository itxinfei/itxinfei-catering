<template>
  <div class="addBrand-container">
    <HeadLable
      :title="'添加菜品'"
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
            label="菜品名称:"
            prop="name"
          >
            <el-input
              v-model="ruleForm.name"
              placeholder="请填写菜品名称"
            />
          </el-form-item>
          <el-form-item
            label="菜品分类"
            prop="cateoryId"
          >
            <el-select
              v-model="ruleForm.categoryId"
              placeholder="请选择菜品分类"
            >
              <el-option
                v-for="(item, index) in dishList"
                :key="index"
                :label="item.name"
                :value="(item as any).category_id"
              />
            </el-select>
          </el-form-item>
        </div>
        <div>
          <el-form-item
            label="菜品价格:"
            prop="name"
          >
            <el-input
              v-model="ruleForm.price"
              placeholder="请设置菜品价格"
            />
          </el-form-item>
          <el-form-item
            label="商品码:"
            prop="name"
          >
            <el-input
              v-model="ruleForm.code"
              placeholder="请输入商品码"
            />
          </el-form-item>
        </div>
        <el-form-item label="口味做法配置:">
          <el-form-item>
            <div class="flavorBox">
              <span
                v-if="dishFlavors.length === 0"
                class="addBut"
                @click="addFlavore"
              > + 添加口味</span>
              <div
                v-if="dishFlavors.length !== 0"
                class="flavor"
              >
                <div class="title">
                  <span>口味名（3个字内）</span><span>口味标签（输入标签回车添加）</span>
                </div>
                <div class="cont">
                  <div
                    v-for="(item, index) in dishFlavors"
                    :key="index"
                    class="items"
                  >
                    <div class="itTit">
                      <SelectInput
                        :dish-flavors-data="dishFlavorsData"
                        :index="index"
                        :value="item.flavor"
                        @select="selectHandle"
                      />
                    </div>
                    <div
                      class="labItems"
                      style="display: flex"
                    >
                      <span
                        v-for="(it, ind) in item.flavorData"
                        :key="ind"
                      >{{ it }} <i @click="delFlavorLabel(Number(index), Number(ind))">X</i></span>
                      <div
                        class="inputBox"
                        :style="inputStyle"
                        contenteditable="true"
                        @focus="flavorPosition(index)"
                        @keydown.enter="keyDownHandle"
                      />
                    </div>
                    <span
                      class="delFlavor"
                      @click="delFlavor(index)"
                    >删除</span>
                  </div>
                </div>
                <div
                  class="addBut"
                  @click="addFlavore"
                >
                  添加口味
                </div>
              </div>
            </div>
          </el-form-item>
        </el-form-item>
        <div>
          <el-form-item
            label="店内售卖状态:"
            prop="name"
          >
            <!-- ds-allow-hardcode:start inline component attr -->
            <el-switch
              v-model="ruleForm.status"
              inactive-color="#ccc"
            />
            <!-- ds-allow-hardcode:end -->
          </el-form-item>
        </div>
        <div>
          <el-form-item
            label="菜品图片"
            prop="region"
          >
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
        <div class="address">
          <el-form-item
            label="菜品描述"
            prop="region"
          >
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
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, onMounted } from 'vue'
import type { FormInstance, UploadProps } from 'element-plus'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import HeadLable from '@/components/HeadLable/index.vue'
import SelectInput from './components/SelectInput.vue'
import { getDishDetails, addDish, editDish, getFlavorList, getDishTypeList } from '@/api/dish'

const route = useRoute()
const router = useRouter()

const ruleFormRef = ref<FormInstance>()
const textarea = ref('')
const value = ref('')
const imageUrl = ref('')
const actionType = ref('')
const dishList = ref<any[]>([])
const dishFlavorsData = ref<any[]>([])
const dishFlavors = ref<any[]>([])
const flavorIndex = ref(0)
const inputStyle = { flex: 1 }
// el-upload 块后 vue-tsc 对 reactive 成员推断中断（3 个绑定误报 .value），宽松口径
const ruleForm = reactive<any>({
  name: '',
  categoryId: '',
  price: '',
  code: '',
  image: '',
  description: '',
  dishFlavors: [] as any[],
  status: true
})

const rules = {
  name: [
    { required: true, message: '请填写菜品名称', trigger: 'blur' }
  ]
}

const selectHandle = (val: any, key: any, ind: any) => {
  const arrDate = [...dishFlavors.value]
  arrDate[key] = JSON.parse(JSON.stringify(dishFlavorsData.value[ind]))
  dishFlavors.value = arrDate
}

const init = () => {
  getDishDetails({ id: route.query.id }).then((res) => {
    const { data } = res.data
    ruleForm.name = data.name || ''
    ruleForm.categoryId = data.categoryId || ''
    ruleForm.price = (data.price ? data.price / 100 : '') as any
    ruleForm.code = data.code || ''
    ruleForm.image = data.image || ''
    ruleForm.description = data.description || ''
    ruleForm.status = data.status === '1' || data.status === 1
    dishFlavors.value = data.dishFlavors || []
    imageUrl.value = data.image || ''
  })
}

// 按钮 - 添加口味
const addFlavore = () => {
  dishFlavors.value.push({ flavor: '', flavorData: [] })
}

// 按钮 - 删除口味
const delFlavor = (ind: number) => {
  dishFlavors.value.splice(ind, 1)
}

// 按钮 - 删除口味标签
const delFlavorLabel = (index: number, ind: number) => {
  dishFlavors.value[index].flavorData.splice(ind, 1)
}

// 口味位置记录
const flavorPosition = (index: number) => {
  flavorIndex.value = index
}

// 添加口味标签（Vue 2 原件用全局 event，迁 $event 传参）
const keyDownHandle = (e: KeyboardEvent) => {
  e.cancelBubble = true
  e.preventDefault()
  e.stopPropagation()

  const el = e.target as HTMLElement
  if (el.innerText.trim() !== '') {
    dishFlavors.value[flavorIndex.value].flavorData.push(el.innerText)
    el.innerText = ''
  }
}

// 获取菜品分类
const getDishList = () => {
  getDishTypeList({ type: 1 }).then((res) => {
    const { data } = res.data
    dishList.value = data
  })
}

// 获取口味列表
const getFlavorListHand = () => {
  getFlavorList('').then((res) => {
    const { data } = res.data
    dishFlavorsData.value = data
  })
}

const goCancel = () => router.push('/shopAdmin/fond')
const submitForm = (st?: any) => {
  ruleFormRef.value?.validate((valid) => {
    if (valid) {
      const params: any = { ...ruleForm }
      params.dishFlavors = dishFlavors.value
      params.status = ruleForm.status ? 1 : 0
      params.price = Number(params.price) * 100
      console.log(params)
      if (actionType.value === 'add') {
        addDish(params).then(() => {
          ElMessage.success('菜品添加成功！')
          if (!st) {
            router.push({ path: '/shopAdmin/fond' })
          }
        }).catch((err) => {
          ElMessage.error('请求出错了：' + err)
        })
      } else {
        editDish(params).then(() => {
          if (!st) {
            router.push({ path: '/shopAdmin/fond' })
          }
          ElMessage.success('菜品修改成功！')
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
  getDishList()
  getFlavorListHand()
  actionType.value = route.query.id ? 'edit' : 'add'
  if (route.query.id) {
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
  .addBrand-container {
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

    .el-form--inline .el-form-item__content {
      width: 293px;
    }

    .el-input {
      width: 293px;
    }

    .address {
      .el-form-item__content {
        width: 777px !important;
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

        .subBox {
          padding-top: 30px;
          text-align: center;
          border-top: solid 1px $gray-5;
        }
      }
    }
  }

  .flavorBox {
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

    .flavor {
      border: solid 1px #dfe2e8;
      border-radius: 3px;
      padding: 15px;
      background: #fafafb;

      .title {
        color: #606168;
      }

      .cont {
        .items {
          display: flex;
          margin: 10px 0;

          .itTit {
            width: 150px;
            margin-right: 15px;

            input {
              width: 100%;
              line-height: 40px;
              border-radius: 3px;
              padding: 0 10px;
            }
          }

          .labItems {
            flex: 1;
            display: flex;
            flex-wrap: wrap;
            border-radius: 3px;
            min-height: 39px;
            border: solid 1px #D8DDE3;
            background: #fff;
            padding: 0 5px;
            span {
              display: inline-block;
              color: #f19c59;
              margin: 5px;
              line-height: 26px;
              height: 26px;
              padding: 0 10px;
              background: #fdf4eb;
              border-radius: 3px;
              border: solid 1px #fae2cd;

              i {
                cursor: pointer;
                font-style: normal;
              }
            }
            .inputBox{
              display: inline-block;
              width: 100%;
              height: 36px;
              line-height:36px;
              overflow: hidden;
            }
          }

          .delFlavor {
            display: inline-block;
            padding: 0 10px;
            color: #f19c59;
            cursor: pointer;
          }
        }
      }
    }
  }
/* ds-allow-hardcode:end */
</style>
