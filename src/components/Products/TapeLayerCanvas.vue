<template>
  <div class="tape-layer-canvas">
    <canvas ref="canvasRef" class="tape-canvas"></canvas>
    <div v-if="activeLayer" class="layer-info">
      <h3>{{ activeLayer.name }}</h3>
      <div class="info-content">
        <div class="color-box" :style="{ backgroundColor: activeLayer.color }"></div>
        <div class="layer-details">
          <p>{{ activeLayer.description }}</p>
          <p v-if="activeLayer.thickness">{{ t('products.tape.layerThickness') }}: {{ activeLayer.thickness }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, computed, nextTick } from 'vue';
import { useI18n } from 'vue-i18n';

const { t } = useI18n();

// 定义带材层的接口
interface TapeLayer {
  id: number;
  name: string;
  description: string;
  thickness: string;
  color: string;
  displayHeight: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

// 引用和状态
const canvasRef = ref<HTMLCanvasElement | null>(null);
const activeLayer = ref<TapeLayer | null>(null);
const canvasWidth = ref(0);
const canvasHeight = ref(0);
const pixelRatio = ref(window.devicePixelRatio || 1);
const hoveredLayer = ref<TapeLayer | null>(null);

// 带材层定义
const layers = ref<TapeLayer[]>([
  {
    id: 1,
    name: t('products.tape.layers.copper'),
    description: t('products.tape.layerDescriptions.copper'),
    thickness: '',
    color: '#d87c3e', // 铜色
    displayHeight: 80,
    x: 0,
    y: 0,
    width: 0,
    height: 0,
  },
  {
    id: 2,
    name: t('products.tape.layers.silver'),
    description: t('products.tape.layerDescriptions.silver'),
    thickness: '1-2 μm',
    color: '#c0c0c0', // 银色
    displayHeight: 30,
    x: 0,
    y: 0,
    width: 0,
    height: 0,
  },
  {
    id: 3,
    name: t('products.tape.layers.rebco'),
    description: t('products.tape.layerDescriptions.rebco'),
    thickness: '1-2 μm',
    color: '#3d5afe', // 蓝色
    displayHeight: 35,
    x: 0,
    y: 0,
    width: 0,
    height: 0,
  },
  {
    id: 4,
    name: t('products.tape.layers.CeO₂'),
    description: t('products.tape.layerDescriptions.CeO₂'),
    thickness: '20-30 nm',
    color: '#ffeb3b', // 黄色
    displayHeight: 20,
    x: 0,
    y: 0,
    width: 0,
    height: 0,
  },
  {
    id: 5,
    name: t('products.tape.layers.lmo'),
    description: t('products.tape.layerDescriptions.lmo'),
    thickness: '30-50 nm',
    color: '#673ab7', // 紫色
    displayHeight: 20,
    x: 0,
    y: 0,
    width: 0,
    height: 0,
  },
  {
    id: 6,
    name: t('products.tape.layers.mgo'),
    description: t('products.tape.layerDescriptions.mgo'),
    thickness: '10-20 nm',
    color: '#64dd17', // 浅绿色
    displayHeight: 20,
    x: 0,
    y: 0,
    width: 0,
    height: 0,
  },
  {
    id: 7,
    name: t('products.tape.layers.Y₂O₃'),
    description: t('products.tape.layerDescriptions.Y₂O₃'),
    thickness: '50-100 nm',
    color: '#ffa000', // 橙色
    displayHeight: 20,
    x: 0,
    y: 0,
    width: 0,
    height: 0,
  },
  {
    id: 8,
    name: t('products.tape.layers.Al₂O₃'),
    description: t('products.tape.layerDescriptions.Al₂O₃'),
    thickness: '50-100 nm',
    color: '#00acc1', // 蓝绿色
    displayHeight: 20,
    x: 0,
    y: 0,
    width: 0,
    height: 0,
  },
  {
    id: 9,
    name: t('products.tape.layers.silver2'),
    description: t('products.tape.layerDescriptions.silver2'),
    thickness: '1-2 μm',
    color: '#c0c0c0', // 银色
    displayHeight: 30,
    x: 0,
    y: 0,
    width: 0,
    height: 0,
  },
  {
    id: 10,
    name: t('products.tape.layers.hastelloy'),
    description: t('products.tape.layerDescriptions.hastelloy'),
    thickness: '50-100 μm',
    color: '#78909c', // 灰色
    displayHeight: 80,
    x: 0,
    y: 0,
    width: 0,
    height: 0,
  }
]);

// 计算总显示高度
const totalDisplayHeight = computed(() => {
  return layers.value.reduce((sum: number, layer: TapeLayer) => sum + layer.displayHeight, 0);
});

// 初始化画布
const initCanvas = () => {
  if (!canvasRef.value) return;
  
  const canvas = canvasRef.value;
  const container = canvas.parentElement;
  
  if (!container) return;
  
  // 设置画布尺寸
  canvasWidth.value = container.clientWidth;
  canvasHeight.value = container.clientHeight;
  
  canvas.width = canvasWidth.value * pixelRatio.value;
  canvas.height = canvasHeight.value * pixelRatio.value;
  
  // 计算各层的位置和尺寸
  calculateLayersPosition();
  
  // 绘制带材层
  drawLayers();
  
  // 添加事件监听
  canvas.addEventListener('mousemove', handleMouseMove);
  canvas.addEventListener('click', handleClick);
  window.addEventListener('resize', handleResize);
};

// 处理窗口调整大小
const handleResize = () => {
  if (!canvasRef.value || !canvasRef.value.parentElement) return;
  
  const container = canvasRef.value.parentElement;
  
  // 更新画布尺寸
  canvasWidth.value = container.clientWidth;
  canvasHeight.value = container.clientHeight;
  
  canvasRef.value.width = canvasWidth.value * pixelRatio.value;
  canvasRef.value.height = canvasHeight.value * pixelRatio.value;
  
  // 重新计算各层的位置和尺寸
  calculateLayersPosition();
  
  // 重新绘制带材层
  drawLayers();
};

// 计算各层的位置和尺寸
const calculateLayersPosition = () => {
  if (!canvasRef.value) return;
  
  const canvas = canvasRef.value;
  const ctx = canvas.getContext('2d');
  
  if (!ctx) return;
  
  // 计算带材的最大宽度（最底层）
  const maxWidth = canvas.width * 0.8;
  
  // 计算垂直位置偏移量（使带材垂直居中）
  const verticalOffset = (canvas.height - totalDisplayHeight.value * pixelRatio.value) / 2;
  
  // 从底部到顶部分配各层的位置
  let currentY = canvas.height - verticalOffset;
  
  // 反转数组以便从底部开始计算
  [...layers.value].reverse().forEach((layer: TapeLayer, index: number) => {
    // 计算该层的高度（根据 displayHeight 和像素比例）
    const height = layer.displayHeight * pixelRatio.value;
    
    // 计算该层的宽度（阶梯状，越往上越窄）
    const widthReduction = 0.05; // 每层宽度减少的比例
    const width = maxWidth * (1 - index * widthReduction);
    
    // 计算该层的水平位置（水平居中）
    const x = (canvas.width - width) / 2;
    
    // 计算该层的垂直位置
    const y = currentY - height;
    
    // 更新该层的坐标和尺寸
    const originalIndex = layers.value.length - 1 - index;
    layers.value[originalIndex].x = x;
    layers.value[originalIndex].y = y;
    layers.value[originalIndex].width = width;
    layers.value[originalIndex].height = height;
    
    // 更新下一层的垂直位置
    currentY = y;
  });
};

// 绘制带材层
const drawLayers = () => {
  if (!canvasRef.value) return;
  
  const canvas = canvasRef.value;
  const ctx = canvas.getContext('2d');
  
  if (!ctx) return;
  
  // 清除画布
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  // 绘制每一层
  layers.value.forEach((layer: TapeLayer, index: number) => {
    // 保存当前的绘图状态
    ctx.save();
    
    // 设置阴影
    ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
    ctx.shadowBlur = 10 * pixelRatio.value;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 5 * pixelRatio.value;
    
    // 设置填充颜色
    ctx.fillStyle = layer.color;
    
    // 如果是活动层，增加高亮效果
    if (activeLayer.value && activeLayer.value.id === layer.id) {
      // 绘制突出的矩形
      const extensionHeight = 20 * pixelRatio.value;
      ctx.fillRect(
        layer.x - 10 * pixelRatio.value,
        layer.y - extensionHeight,
        layer.width + 20 * pixelRatio.value,
        layer.height + extensionHeight
      );
      
      // 绘制边框
      ctx.strokeStyle = '#333';
      ctx.lineWidth = 2 * pixelRatio.value;
      ctx.strokeRect(
        layer.x - 10 * pixelRatio.value,
        layer.y - extensionHeight,
        layer.width + 20 * pixelRatio.value,
        layer.height + extensionHeight
      );
    } else {
      // 绘制正常的矩形
      ctx.fillRect(layer.x, layer.y, layer.width, layer.height);
      
      // 绘制边框
      ctx.strokeStyle = '#333';
      ctx.lineWidth = 1 * pixelRatio.value;
      ctx.strokeRect(layer.x, layer.y, layer.width, layer.height);
    }
    
    // 恢复绘图状态
    ctx.restore();
  });
};

// 处理鼠标移动
const handleMouseMove = (event: MouseEvent) => {
  if (!canvasRef.value) return;
  
  const canvas = canvasRef.value;
  const rect = canvas.getBoundingClientRect();
  
  // 计算鼠标在画布上的位置
  const x = (event.clientX - rect.left) * pixelRatio.value;
  const y = (event.clientY - rect.top) * pixelRatio.value;
  
  // 检查鼠标是否在某一层上
  let hoveredLayer = null;
  
  // 从上往下检查（绘制顺序的相反顺序）
  for (let i = 0; i < layers.value.length; i++) {
    const layer = layers.value[i];
    
    // 检查鼠标是否在该层的矩形区域内
    if (
      x >= layer.x &&
      x <= layer.x + layer.width &&
      y >= layer.y &&
      y <= layer.y + layer.height
    ) {
      hoveredLayer = layer;
      break;
    }
  }
  
  // 更新活动层
  if (hoveredLayer !== activeLayer.value) {
    activeLayer.value = hoveredLayer;
    drawLayers();
  }
};

// 处理点击事件
const handleClick = (event: MouseEvent) => {
  if (activeLayer.value) {
    console.log('Layer clicked:', activeLayer.value.name);
  }
};

// 处理鼠标移入移出
const handleMouseEnter = (layer: TapeLayer) => {
  hoveredLayer.value = layer;
};

const handleMouseLeave = () => {
  hoveredLayer.value = null;
};

// 组件挂载
onMounted(() => {
  initCanvas();
});

// 组件卸载前清理
onBeforeUnmount(() => {
  if (canvasRef.value) {
    canvasRef.value.removeEventListener('mousemove', handleMouseMove);
    canvasRef.value.removeEventListener('click', handleClick);
  }
  
  window.removeEventListener('resize', handleResize);
});
</script>

<style scoped>
.tape-layer-canvas {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 400px;
}

.tape-canvas {
  width: 100%;
  height: 100%;
  min-height: 400px;
  background-color: #f9f9f9;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  display: block;
}

.layer-info {
  position: absolute;
  right: 20px;
  top: 20px;
  width: 250px;
  background-color: rgba(255, 255, 255, 0.95);
  border-radius: 8px;
  padding: 15px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  z-index: 10;
}

.layer-info h3 {
  margin-top: 0;
  margin-bottom: 10px;
  color: #333;
  font-size: 16px;
}

.info-content {
  display: flex;
  align-items: flex-start;
}

.color-box {
  width: 20px;
  height: 20px;
  margin-right: 10px;
  border-radius: 4px;
  border: 1px solid #ccc;
  flex-shrink: 0;
}

.layer-details {
  flex: 1;
}

.layer-details p {
  margin: 5px 0;
  font-size: 14px;
  color: #555;
}
</style> 