<template>
  <div class="addBrand-container">
    <HeadLable
      :title="'添加店长'"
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
            label="店长姓名:"
            prop="storeManagerName"
          >
            <el-input
              v-model="ruleForm.storeManagerName"
              placeholder="请输入店长姓名"
            />
          </el-form-item>
        </div>
        <div>
          <el-form-item
            label="店长联系方式:"
            prop="storeManagerPhone"
          >
            <el-input
              v-model="ruleForm.storeManagerPhone"
              placeholder="请输入联系方式"
            />
          </el-form-item>
        </div>
        <div class="checkboxCont">
          <div class="title">
            负责门店:
          </div>
          <div class="labCont">
            <span
              :class="{ act: active === '全国' }"
              @click="handleActive('全国')"
            >全国</span>
            <span
              v-for="(item, index) in regionData"
              :key="index"
              :class="{ act: active === item }"
              @click="handleActive(item)"
            >{{ item }}</span>
          </div>
          <div class="checkCont">
            <el-checkbox-group v-model="checkList">
              <el-checkbox
                v-for="(item, index) in stopList"
                :key="index"
                :disabled="isDisabled(item)"
                :label="item.storeId"
              >
                {{ item.storeName }}
              </el-checkbox>
            </el-checkbox-group>
          </div>
        </div>
        <div class="subBox address">
          <el-form-item>
            <el-button @click="router.push('/shopowner')">
              取消
            </el-button>
            <el-button
              type="primary"
              @click="submitForm(undefined)"
            >
              保存
            </el-button>
            <el-button
              type="primary"
              class="continue"
              @click="submitForm(true)"
            >
              保存并继续添加
            </el-button>
          </el-form-item>
        </div>
      </el-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, onMounted } from 'vue'
import type { FormInstance } from 'element-plus'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import HeadLable from '@/components/HeadLable/index.vue'
import { addShopOwner, getShopOwnerDetails, editShopOwner, getProvince, getProvinceStopList } from '@/api/brand'

const route = useRoute()
const router = useRouter()

const ruleFormRef = ref<FormInstance>()
const regionData = ref<any[]>([])
const stopList = ref<any[]>([])
const ruleForm = reactive({
  storeManagerName: '',
  storeManagerPhone: '',
  storeIds: [] as string[],
  stores: [] as any[]
})

const checkList = ref<string[]>([])
const active = ref('全国')

const rules = {
  storeManagerName: [{ required: true, message: '请输入店长姓名', trigger: 'blur' }],
  storeManagerPhone: [{ required: true, message: '请输入店长联系方式', trigger: 'blur' }]
}

const init = () => {
  getProvince({}).then((res) => {
    const { data } = res.data
    regionData.value = data
  })
  getRegionStop('全国')
}

// 根据区域获取门店列表
const getRegionStop = (region: any) => {
  const params = region === '全国' ? 'all' : region
  getProvinceStopList({ region: params }).then((res) => {
    const { data } = res.data
    stopList.value = data
  })
}

// 修改时获取店长详情
const getShopOwnerDet = () => {
  getShopOwnerDetails({ id: route.query.id }).then((res) => {
    const { data } = res.data
    const stores: string[] = []
    data.stores.forEach((n) => {
      stores.push(n.storeId)
    })

    ruleForm.storeManagerName = data.storeManagerName
    ruleForm.storeManagerPhone = data.storeManagerPhone
    checkList.value = stores
    ruleForm.stores = stores
  })
}

// 是否已被勾选
const isDisabled = (item: any) => {
  let disable = false
  if (item.storeManagerId && (ruleForm.stores || []).indexOf(item.storeId) === -1) {
    disable = true
  }
  return disable
}

// 数据提交
const submitForm = (st?: any) => {
  ruleFormRef.value?.validate((valid) => {
    if (valid) {
      const params = { ...ruleForm }
      params.storeIds = checkList.value
      if (!route.query.id) {
        addShopOwner(params).then(() => {
          ElMessage.success('店长添加成功！')
          if (!st) {
            router.push({ path: '/shopowner' })
          }
        }).catch((err) => {
          ElMessage.error('请求出错了：' + err)
        })
      } else {
        editShopOwner(params).then(() => {
          ElMessage.success('店长修改成功！')
          if (!st) {
            router.push({ path: '/shopowner' })
          }
        }).catch((err) => {
          ElMessage.error('请求出错了：' + err)
        })
      }
    } else {
      console.log('验证失败，请完善信息后重试!!')
    }
  })
}

const handleActive = (state: any) => {
  active.value = state
  getRegionStop(active.value)
}

onMounted(() => {
  init()
  if (route.query.id) {
    getShopOwnerDet()
  }
})
</script>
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
    .el-select > .el-input{
      width: 293px;
    }
    .address {
      .el-form-item__content{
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
        .checkboxCont{
          margin-bottom: 30px;
          .title{
            width: 180px;
            text-align: right;
            font-size: 14px;
            padding-right: 12px;
            color: $gray-2;
          }
          .labCont{
            color: $gray-2;
            margin: 20px 0;
            margin-left: 99px;
            span{
              font-size: 12px;
              cursor: pointer;
              display: inline-block;
              padding: 4px 10px;
              margin: 10px;
              border:solid 1px $gray-4;
              border-radius: 3px;
            }
            .act{
              color: $mine;
              border-color: $mine;
            }
          }
          .checkCont{
            margin-left: 108px;
          }
        }
        .subBox{
          padding-top: 30px;
          text-align: center;
          border-top: solid 1px $gray-5;
        }
      }
    }
  }
/* ds-allow-hardcode:end */
</style>
