<template>
  <div class="tower-page">
    <div class="header">
      <h1>应县木塔结构解析</h1>
      <p>探索世界现存最高最古老纯木结构楼阁式建筑的奥秘</p>
      <button class="back-btn" @click="goBack">返回地图</button>
    </div>
    
    <div class="main-content">
      <div class="tower-model">
        <div class="model-container">
          <img src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=detailed%203D%20model%20of%20Yingxian%20Wooden%20Pagoda%20with%20annotations%20of%20structural%20parts&image_size=landscape_16_9" alt="应县木塔模型" class="tower-image">
          
          <!-- 木塔零件注释 -->
          <div class="part" :class="{ 'active': activePart === 'dougong' }" data-part="dougong" @mouseenter="showTooltip('dougong')" @mouseleave="hideTooltip()" @click="analyzePart('dougong')">
            <div class="part-tooltip" v-if="activePart === 'dougong'">
              <h3>斗拱</h3>
              <p>中国传统建筑中特有的结构构件，由斗、拱、昂等组成，用于支撑屋檐和传递荷载。</p>
              <button class="analyze-btn" @click.stop="analyzePart('dougong')">AI 详细分析</button>
            </div>
          </div>
          
          <div class="part" :class="{ 'active': activePart === 'column' }" data-part="column" @mouseenter="showTooltip('column')" @mouseleave="hideTooltip()" @click="analyzePart('column')">
            <div class="part-tooltip" v-if="activePart === 'column'">
              <h3>柱子</h3>
              <p>木塔的主要垂直承重构件，支撑着整个建筑的重量。</p>
              <button class="analyze-btn" @click.stop="analyzePart('column')">AI 详细分析</button>
            </div>
          </div>
          
          <div class="part" :class="{ 'active': activePart === 'beam' }" data-part="beam" @mouseenter="showTooltip('beam')" @mouseleave="hideTooltip()" @click="analyzePart('beam')">
            <div class="part-tooltip" v-if="activePart === 'beam'">
              <h3>梁枋</h3>
              <p>水平承重构件，连接柱子和支撑上层结构。</p>
              <button class="analyze-btn" @click.stop="analyzePart('beam')">AI 详细分析</button>
            </div>
          </div>
          
          <div class="part" :class="{ 'active': activePart === 'roof' }" data-part="roof" @mouseenter="showTooltip('roof')" @mouseleave="hideTooltip()" @click="analyzePart('roof')">
            <div class="part-tooltip" v-if="activePart === 'roof'">
              <h3>屋顶</h3>
              <p>木塔的顶部结构，采用中国传统的歇山顶形式，覆盖琉璃瓦。</p>
              <button class="analyze-btn" @click.stop="analyzePart('roof')">AI 详细分析</button>
            </div>
          </div>
        </div>
      </div>
      
      <div class="control-panel">
        <h2>功能控制</h2>
        
        <div class="control-group">
          <h3>视图控制</h3>
          <button class="control-btn">旋转模型</button>
          <button class="control-btn">缩放模型</button>
          <button class="control-btn">重置视图</button>
        </div>
        
        <div class="control-group">
          <h3>分析功能</h3>
          <button class="control-btn" @click="showForceVisualization">力学可视化</button>
          <button class="control-btn" @click="showMaterialAnalysis">材料分析</button>
          <button class="control-btn" @click="showHistoryInfo">历史信息</button>
        </div>
        
        <div class="control-group">
          <h3>AI 分析</h3>
          <p>点击模型上的零件，或选择下方零件进行详细分析：</p>
          <select v-model="selectedPart" @change="analyzePart(selectedPart)">
            <option value="">选择零件</option>
            <option value="dougong">斗拱</option>
            <option value="column">柱子</option>
            <option value="beam">梁枋</option>
            <option value="roof">屋顶</option>
          </select>
        </div>
      </div>
    </div>
    
    <!-- AI 分析弹窗 -->
    <div class="ai-modal" v-if="showAiModal">
      <div class="ai-modal-content">
        <div class="ai-modal-header">
          <h2>AI 零件分析</h2>
          <button class="close-btn" @click="showAiModal = false">&times;</button>
        </div>
        <div class="ai-modal-body">
          <div v-if="loading" class="loading">
            <p>AI 正在分析...<span class="dot-animation">...</span></p>
          </div>
          <div v-else-if="aiAnalysis" class="ai-analysis">
            <h3>{{ aiAnalysis.partName }} 详细分析</h3>
            <p>{{ aiAnalysis.content }}</p>
          </div>
          <div v-else class="ai-error">
            <p>分析失败，请重试</p>
          </div>
        </div>
        <div class="ai-modal-footer">
          <button class="close-btn" @click="showAiModal = false">关闭</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { sendToDeepSeek } from '../api/deepseek.js';

export default {
  name: 'TowerPage',
  data() {
    return {
      activePart: null,
      selectedPart: '',
      showAiModal: false,
      loading: false,
      aiAnalysis: null
    };
  },
  methods: {
    goBack() {
      // 实现返回主页的路由跳转
      window.location.hash = '';
    },
    showTooltip(part) {
      this.activePart = part;
    },
    hideTooltip() {
      this.activePart = null;
    },
    async analyzePart(part) {
      if (!part) return;
      
      this.showAiModal = true;
      this.loading = true;
      
      try {
        const prompt = `你是一个专业的古建筑专家。请详细分析应县木塔的${this.getPartName(part)}，包括其结构特点、历史意义、建造工艺等方面。`;
        const result = await sendToDeepSeek(prompt);

        if (result.success) {
          this.aiAnalysis = {
            partName: this.getPartName(part),
            content: result.answer
          };
        } else {
          this.aiAnalysis = null;
        }
      } catch (error) {
        console.error('AI 分析错误:', error);
        this.aiAnalysis = null;
      } finally {
        this.loading = false;
      }
    },
    getPartName(part) {
      const partNames = {
        dougong: '斗拱',
        column: '柱子',
        beam: '梁枋',
        roof: '屋顶'
      };
      return partNames[part] || part;
    },
    showForceVisualization() {
      console.log('显示力学可视化');
      // 这里可以实现力学可视化功能
    },
    showMaterialAnalysis() {
      console.log('显示材料分析');
      // 这里可以实现材料分析功能
    },
    showHistoryInfo() {
      console.log('显示历史信息');
      // 这里可以实现历史信息功能
    }
  }
};
</script>

<style scoped>
.tower-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  padding: 20px;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 40px;
  padding: 20px;
  background: white;
  border-radius: 10px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.header h1 {
  font-size: 32px;
  color: #333;
  margin: 0;
}

.header p {
  font-size: 16px;
  color: #666;
  margin: 5px 0 0 0;
}

.back-btn {
  padding: 10px 20px;
  background: #1890ff;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.3s;
}

.back-btn:hover {
  background: #096dd9;
}

.main-content {
  display: flex;
  gap: 20px;
  margin-bottom: 40px;
}

.tower-model {
  flex: 1;
  background: white;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.model-container {
  position: relative;
  width: 100%;
  height: 600px;
  overflow: hidden;
  border-radius: 5px;
}

.tower-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.part {
  position: absolute;
  background: rgba(24, 144, 255, 0.3);
  border: 2px solid #1890ff;
  border-radius: 5px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.part:hover {
  background: rgba(24, 144, 255, 0.5);
  transform: scale(1.05);
}

.part.active {
  background: rgba(24, 144, 255, 0.7);
}

/* 斗拱位置 */
.part[data-part="dougong"] {
  top: 30%;
  left: 40%;
  width: 20%;
  height: 15%;
}

/* 柱子位置 */
.part[data-part="column"] {
  top: 40%;
  left: 30%;
  width: 5%;
  height: 40%;
}

/* 梁枋位置 */
.part[data-part="beam"] {
  top: 45%;
  left: 35%;
  width: 30%;
  height: 5%;
}

/* 屋顶位置 */
.part[data-part="roof"] {
  top: 10%;
  left: 35%;
  width: 30%;
  height: 20%;
}

.part-tooltip {
  position: absolute;
  background: white;
  padding: 15px;
  border-radius: 5px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  z-index: 100;
  width: 200px;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  margin-top: 10px;
}

.part-tooltip h3 {
  margin: 0 0 5px 0;
  color: #333;
  font-size: 16px;
}

.part-tooltip p {
  margin: 0 0 10px 0;
  color: #666;
  font-size: 14px;
}

.analyze-btn {
  padding: 5px 10px;
  background: #28a745;
  color: white;
  border: none;
  border-radius: 3px;
  cursor: pointer;
  font-size: 12px;
  transition: background 0.3s;
}

.analyze-btn:hover {
  background: #218838;
}

.control-panel {
  width: 300px;
  background: white;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.control-panel h2 {
  margin-bottom: 20px;
  color: #333;
  font-size: 20px;
}

.control-group {
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid #f0f0f0;
}

.control-group:last-child {
  margin-bottom: 0;
  padding-bottom: 0;
  border-bottom: none;
}

.control-group h3 {
  margin-bottom: 10px;
  color: #666;
  font-size: 16px;
}

.control-btn {
  display: block;
  width: 100%;
  padding: 10px;
  margin-bottom: 10px;
  background: #f0f0f0;
  border: 1px solid #d9d9d9;
  border-radius: 5px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s ease;
}

.control-btn:hover {
  background: #e6f7ff;
  border-color: #91d5ff;
}

.control-group p {
  margin-bottom: 10px;
  color: #666;
  font-size: 14px;
}

.control-group select {
  width: 100%;
  padding: 10px;
  border: 1px solid #d9d9d9;
  border-radius: 5px;
  font-size: 14px;
  background: white;
  cursor: pointer;
}

.ai-modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.ai-modal-content {
  background: white;
  border-radius: 10px;
  width: 80%;
  max-width: 800px;
  max-height: 80%;
  overflow: auto;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.ai-modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border-bottom: 1px solid #f0f0f0;
}

.ai-modal-header h2 {
  margin: 0;
  color: #333;
}

.close-btn {
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #999;
  transition: color 0.3s;
}

.close-btn:hover {
  color: #333;
}

.ai-modal-body {
  padding: 20px;
}

.loading {
  text-align: center;
  padding: 40px;
  color: #666;
}

.dot-animation {
  animation: blink 1.4s infinite;
}

@keyframes blink {
  0%, 100% { opacity: 0.2; }
  50% { opacity: 1; }
}

.ai-analysis h3 {
  margin-bottom: 15px;
  color: #333;
}

.ai-analysis p {
  line-height: 1.6;
  color: #666;
}

.ai-error {
  text-align: center;
  padding: 40px;
  color: #ff4d4f;
}

.ai-modal-footer {
  padding: 20px;
  border-top: 1px solid #f0f0f0;
  text-align: right;
}

.ai-modal-footer .close-btn {
  padding: 10px 20px;
  background: #f0f0f0;
  border: 1px solid #d9d9d9;
  border-radius: 5px;
  font-size: 14px;
  color: #333;
}

.ai-modal-footer .close-btn:hover {
  background: #e6f7ff;
  border-color: #91d5ff;
  color: #1890ff;
}

@media (max-width: 768px) {
  .main-content {
    flex-direction: column;
  }
  
  .control-panel {
    width: 100%;
  }
  
  .header {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
}
</style>