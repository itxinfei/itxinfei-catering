<template>
  <div class="addBrand-container">
    <HeadLable :title="'门店设置'" />
    <div class="container">
      <el-form
        ref="ruleFormRef"
        :model="ruleForm"
        :inline="true"
        label-width="180px"
        class="demo-ruleForm"
      >
        <div class="describeBox">
          <el-form-item label="备注:">
            <div class="describe">
              <div class="lab">
                <span
                  v-for="(item, index) in ruleForm.remarks"
                  :key="index"
                  :class="{ act: index == mak }"
                  @click="actionHandle(index)"
                >{{ item.remarkName }}</span>
              </div>
              <div class="desBox">
                <div class="labCont">
                  <span
                    v-for="(item, index) in currentRemarkValue"
                    :key="index"
                  > {{ item }} <i @click="desLable(Number(index))">X</i></span>
                </div>
                <div class="inputBox">
                  <el-input
                    v-model="desValue"
                    class="inputBut"
                    width="100%"
                    placeholder="请输入备注内容，不超过20字"
                  />
                  <div>
                    <span
                      style="cursor: pointer"
                      class="continue"
                      @click="addDesLable"
                    >添加备注</span>
                  </div>
                </div>
              </div>
            </div>
          </el-form-item>
        </div>
        <div class="subBox address">
          <el-form-item>
            <el-button
              type="primary"
              @click="submitForm"
            >
              保存
            </el-button>
          </el-form-item>
        </div>
      </el-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, computed, onMounted } from 'vue'
import type { FormInstance } from 'element-plus'
import { ElMessage } from 'element-plus'
import HeadLable from '@/components/HeadLable/index.vue'
import { getShopSetData, editShopSet } from '@/api/shopSet'

const ruleFormRef = ref<FormInstance>()
const mak = ref(0)
const desValue = ref('')
const ruleForm = reactive({
  remarks: [
    {
      remarkName: '退菜原因',
      remarkValue: ['太难吃']
    }
  ] as any[]
})

// 当前选中备注的值（原件直接下标访问，空数组时会崩，这里兜底）
const currentRemarkValue = computed(() => {
  const cur = ruleForm.remarks[mak.value]
  return cur && cur.remarkValue ? cur.remarkValue : []
})

const init = () => {
  getShopSetData({}).then((res) => {
    const { data } = res.data
    if (data && data.remarks) {
      ruleForm.remarks = data.remarks
      if (mak.value >= ruleForm.remarks.length) {
        mak.value = 0
      }
    }
  }).catch((err) => {
    ElMessage.error('获取初始化门店信息失败：' + err)
  })
}

// 点击标签
const actionHandle = (ind: number) => {
  mak.value = ind
}

// 添加备注标签
const addDesLable = () => {
  if (desValue.value) {
    const cur = ruleForm.remarks[mak.value]
    if (cur) {
      cur.remarkValue.push(desValue.value)
      desValue.value = ''
    }
  }
}

// 删除标签
const desLable = (ind: number) => {
  const cur = ruleForm.remarks[mak.value]
  if (cur) {
    cur.remarkValue.splice(ind, 1)
  }
}

const submitForm = () => {
  ruleFormRef.value?.validate((valid) => {
    if (valid) {
      editShopSet(ruleForm).then(() => {
        ElMessage.success('门店设置成功！')
      }).catch((err) => {
        ElMessage.error('请求出错了：' + err)
      })
    } else {
      console.log('error submit!!')
          }
  })
}

onMounted(() => {
  init()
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
    .el-input{
      width: 293px;
    }
    .address {
      .el-form-item__content{
        width: 777px !important;
      }
    }
    .describeBox{
      .el-form-item__content{
        width: 777px !important;
      }
    }
    .inputBut{
      .el-input__inner{
        border:none !important;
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
        .describe{
          display: flex;
          position: relative;
          width: 100%;
          padding-top: 50px;
          .lab{
            width: 120px;
            min-height: 250px;
            span{
              display: inline-block;
              cursor: pointer;
              width: 92px;
              border-right: solid 2px $gray-5;
              padding-right: 10px;
            }
            .act{
              color: $mine;
                border-right: solid 2px $mine;
              }
            }
            .desBox{
              flex: 1;
              position: relative;
              background: $bgColor;
              border: solid 2px $gray-4;
              border-radius: 4px;
              .labCont{
                span{
                display: inline-block;
                color:$mine;
                margin: 5px;
                line-height: 30px;
                height: 30px;
                padding: 0 10px;
                background: #fdf4eb;
                border-radius: 3px;
                border: solid 1px #fae2cd;
                i{
                  cursor: pointer;
                  font-style: normal;
                }
              }
            }
            .inputBox{
              position: absolute;
              display: flex;
              background: #fff;
              width: 100%;
              bottom: 0;
              padding-right: 20px;
              border-top: solid 2px $gray-4;
              span{
                padding: 5px 15px;
                color: #fff;
                border-radius: 3px;
                font-size: 12px;
              }
            }
            .inputBut{
              flex: 1;
              color: #fff;
              padding-right:20px;
            }
          }
        }
      }
    }
  }
/* ds-allow-hardcode:end */
</style>
