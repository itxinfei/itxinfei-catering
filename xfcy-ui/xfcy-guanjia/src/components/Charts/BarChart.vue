<template>
  <div
    :id="id"
    :class="className"
    :style="{ height: height, width: width }"
  />
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import echarts from 'echarts'
import { useChartResize } from './mixins/resize'

const props = defineProps<{
  className?: string
  id?: string
  width?: string
  height?: string
  title?: string
  chartData?: any
}>()

const chart = ref<any>(null)

const initChart = () => {
  chart.value = echarts.init(document.getElementById(props.id || 'chart') as HTMLDivElement)

  const data = props.chartData

  chart.value.setOption({
    title: {
      text: props.title,
      left: 'left'
    },
    tooltip: {
      trigger: 'item',
      formatter: '{a} <br/>{b} : {c} ({d}%)'
    },
    legend: {
      type: 'scroll',
      orient: 'vertical',
      left: 0,
      top: 50,
      bottom: 20,
      data: data.legendData,
      selected: data.selected
    },
    series: [
      {
        name: '姓名',
        type: 'pie',
        radius: '65%',
        left: 80,
        center: ['40%', '50%'],
        data: data.seriesData,
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)'
          }
        },
        itemStyle: {
          normal: {
            color: (params: any) => {
              const colorList = [
                '#389BFF', '#FF903D', '#FFFF00', '#FF8C00', '#FF0000', '#FE8463'
              ]
              return colorList[params.dataIndex]
            }
          }
        }
      }
    ]
  })
}

onMounted(() => {
  initChart()
  useChartResize(() => chart.value)
})

onBeforeUnmount(() => {
  if (chart.value) {
    chart.value.dispose()
    chart.value = null
  }
})
</script>
