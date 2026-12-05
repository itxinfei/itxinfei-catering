<template>
  <div class="addDish">
    <div class="leftCont">
      <div
        v-show="!seachKey.trim()"
        class="tabBut"
      >
        <span
          v-for="(item, index) in dishType"
          :key="index"
          :class="{ act: index == keyInd }"
          @click="checkTypeHandle(index, item.category_id)"
        >{{ item.name }}</span>
      </div>
      <div class="tabList">
        <div class="table">
          <div v-if="dishList.length === 0">
            暂无菜品!
          </div>
          <el-checkbox-group
            v-if="dishList.length > 0"
            v-model="checkedList"
            @change="checkedListHandle"
          >
            <div
              v-for="(item, index) in dishList"
              :key="index"
              class="items"
            >
              <el-checkbox
                :key="index"
                :label="item"
              >
                <div class="item">
                  <span style="flex: 3;text-align: left">{{ item.dishName }}</span>
                  <span>{{ item.status == 0 ? '停售' : '在售' }}</span>
                  <span>{{ Number(item.price) / 100 }}</span>
                </div>
              </el-checkbox>
            </div>
          </el-checkbox-group>
        </div>
      </div>
    </div>
    <div class="ritCont">
      <div class="tit">
        已选菜品()
      </div>
      <div class="items">
        <div
          v-for="(item, ind) in checkedList"
          :key="ind"
          class="item"
        >
          <span>{{ item.dishName }}</span>
          <span class="price">￥ {{ Number(item.price) / 100 }} </span>
          <span
            class="del"
            @click="delCheck(ind)"
          >
            <img
              src="./../../../assets/icons/btn_clean@2x.png"
              alt=""
            >
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import { getDishTypeList, getDishListType } from '@/api/dish'

const props = defineProps<{
  value?: number
  checkList?: any[]
  seachKey?: string
}>()

const emit = defineEmits<{
  (e: 'checkList', value: any[]): void
}>()

const dishType = ref<any[]>([])
const dishList = ref<any[]>([])
const dishListCache = ref<any[]>([])
const keyInd = ref(0)
const searchValue = ref('')
const checkedList = ref<any[]>([])

const fetchDishType = () => {
  getDishTypeList({ type: 1 }).then((res) => {
    const { data } = res.data
    dishType.value = data
    fetchDishList(data[0].category_id)
  })
}

// 通过套餐ID获取菜品列表分类
const fetchDishList = (id: number) => {
  getDishListType({ id }).then((res) => {
    const { data } = res.data
    if (data.length === 0) {
      dishList.value = []
      return
    }
    const newArr = data
    newArr.forEach((n: any) => {
      n.dishId = n.id
      n.copies = 1
      n.dishName = n.name
    })
    dishList.value = newArr
  })
}

// 关键词搜索菜品列表分类
const getDishForName = (name: any) => {
  getDishListType({ name }).then((res) => {
    const { data } = res.data
    const newArr = data.items
    newArr.forEach((n: any) => {
      n.dishId = n.id
      n.dishName = n.name
    })
    dishList.value = newArr
  })
}

const checkTypeHandle = (ind: number, id: any) => {
  keyInd.value = ind
  fetchDishList(id)
}

const checkedListHandle = () => {
  emit('checkList', checkedList.value)
}

watch(
  () => props.checkList,
  (value) => {
    checkedList.value = value
  }
)

watch(
  () => props.seachKey,
  (value) => {
    if (value && value.trim()) {
      getDishForName(value)
    }
  }
)

const delCheck = (ind: any) => {
  checkedList.value.splice(ind, 1)
}

onMounted(() => {
  fetchDishType()
})
</script>
<style lang="scss">
  .addDish{
    .el-checkbox__label{
      width: 100%;
    }
  }
</style>
<style lang="scss" scoped>
.addDish{
  padding:0 20px;
  display: flex;
  line-height: 40px;
  .leftCont{
    display: flex;
    border-right: solid 2px #E4E7ED;
    width: 60%;
    padding: 15px;
    .tabBut{
      width: 110px;
      span{
        display: block;
        text-align: center;
        border-right: solid 2px #f4f4f4;
        cursor: pointer;
      }
    }
    .act{
      border-color: $mine !important;
    }
    .tabList{
      flex: 1;
      padding: 15px;
      .table{
        border: solid 1px #f4f4f4;
        border-bottom: solid 1px #f4f4f4;
        .items{
          border-bottom: solid 1px #f4f4f4;
          padding: 0 10px;
          display: flex;
          .el-checkbox,.el-checkbox__label{
            width: 100%;
          }
          .item{
            display: flex;
            padding-right: 20px;
            span{
              display: inline-block;
              text-align: center;
              flex: 1;
            }
          }
        }
      }
    }
  }
  .ritCont{
    width: 40%;
    padding: 0 15px;
    .item {
      box-shadow:0px 1px 4px 3px rgba(0,0,0,0.03);
      display: flex;
      text-align: center;
      padding: 0 10px;
      margin-bottom: 20px;
      border-radius: 6px;
      color:#818693;
      span:first-child{
        text-align: left;
        color:#20232A;
      }
      .price{
        display: inline-block;
        flex: 1;
      }
      .del{
        cursor: pointer;
        img{
          position: relative;
          top:5px;
          width: 20px;
        }
      }
    }
  }
}
</style>
