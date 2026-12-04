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
  chart.value.setOption({
    backgroundColor: '#fff',
    title: {
      text: props.title,
      top: '0',
      textStyle: {
        color: '#000',
        fontSize: 18
      },
      subtextStyle: {
        color: '#90979c',
        fontSize: 16
      }
    },
    tooltip: {
      trigger: 'axis'
    },
    grid: {
      left: '50',
      right: '5%',
      borderWidth: 0,
      top: 60,
      bottom: 25,
      textStyle: {
        color: '#fff'
      }
    },
    xAxis: [{
      type: 'category',
      axisLine: {
        lineStyle: {
          color: '#90979c'
        }
      },
      splitLine: {
        show: false
      },
      axisTick: {
        show: true
      },
      splitArea: {
        show: false
      },
      axisLabel: {
        interval: 0
      },
      data: props.chartData.xData
    }],
    yAxis: [{
      type: 'value',
      splitLine: {
        show: false
      },
      axisLine: {
        lineStyle: {
          color: '#90979c'
        }
      },
      axisTick: {
        show: false
      },
      axisLabel: {
        interval: 0
      },
      splitArea: {
        show: false
      }
    }],
    series: [{
      name: 'female',
      type: 'bar',
      stack: 'total',
      barMaxWidth: 15,
      barGap: '10%',
      itemStyle: {
        normal: {
          barBorderRadius: [10, 10, 0, 0],
          color: new echarts.graphic.LinearGradient(
            0, 0, 0, 1,
            [
              { offset: 0, color: '#FFA868' },
              { offset: 1, color: '#FF9240' }
            ]
          )
        },
        label: {
          show: true,
          textStyle: {
            color: '#fff'
          },
          position: 'insideTop',
          formatter: (p: any) => {
            return p.value > 0 ? p.value : ''
          }
        }
      },
      data: props.chartData.yData
    }]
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
