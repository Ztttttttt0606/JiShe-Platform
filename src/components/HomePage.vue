<template>
  <div class="home-page">
    <div class="header">
      <h1>中国古建筑文化探索</h1>
      <p>探索中国古代建筑的魅力与智慧</p>
    </div>
    
    <div class="map-container">
      <div class="map" ref="mapRef">
        <div 
          v-for="point in mapPoints" 
          :key="point.name"
          :class="['map-point', { 'highlighted': point.name === '应县木塔', 'disabled': point.disabled }]"
          :style="{ left: point.lng + '%', top: point.lat + '%' }"
          @click="navigateTo(point)"
        >
          <div class="point-tooltip">
            <h3>{{ point.name }}</h3>
            <p>{{ point.description }}</p>
          </div>
        </div>
      </div>
    </div>
    
    <div class="stats-container">
      <div class="stat-card">
        <h3>{{ roseChart.title }}</h3>
        <div class="rose-chart">
          <!-- 这里可以添加玫瑰图 -->
        </div>
      </div>
      <div class="stat-card">
        <h3>{{ barChart.title }}</h3>
        <div class="bar-chart">
          <!-- 这里可以添加柱状图 -->
        </div>
      </div>
    </div>
    
    <div class="highlights-container">
      <h2>应县木塔亮点</h2>
      <div class="highlights-grid">
        <div v-for="(highlight, index) in highlights" :key="index" class="highlight-card">
          <div class="highlight-icon">{{ highlight.icon }}</div>
          <h3>{{ highlight.title }}</h3>
          <p class="highlight-value">{{ highlight.value }}</p>
          <p class="highlight-description">{{ highlight.description }}</p>
        </div>
      </div>
    </div>
    
    <div class="timeline-container">
      <h2>历史 timeline</h2>
      <div class="timeline">
        <div v-for="(item, index) in timeline" :key="index" class="timeline-item">
          <div class="timeline-year">{{ item.year }}</div>
          <div class="timeline-event">{{ item.event }}</div>
          <div class="timeline-description">{{ item.description }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import homeData from '../data/home-data.json';

export default {
  name: 'HomePage',
  data() {
    return {
      mapPoints: homeData.mapPoints,
      roseChart: homeData.roseChart,
      barChart: homeData.barChart,
      highlights: homeData.highlights,
      timeline: homeData.timeline
    };
  },
  methods: {
    navigateTo(point) {
      if (point.disabled) return;
      const link = point.link;
      if (!link || link === '#') return;
      const hash = link.startsWith('/') ? link.slice(1) : link.replace(/^#/, '');
      window.location.hash = hash;
    }
  }
};
</script>

<style scoped>
.home-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  padding: 20px;
}

.header {
  text-align: center;
  margin-bottom: 40px;
  padding: 40px 20px;
  background: white;
  border-radius: 10px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.header h1 {
  font-size: 36px;
  color: #333;
  margin-bottom: 10px;
}

.header p {
  font-size: 18px;
  color: #666;
}

.map-container {
  position: relative;
  height: 600px;
  background: url('https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=detailed%20chinese%20map%20with%20ancient%20architecture%20locations&image_size=landscape_16_9') center/cover;
  border-radius: 10px;
  margin-bottom: 40px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.map {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.map-point {
  position: absolute;
  width: 20px;
  height: 20px;
  background: #ff4d4f;
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  box-shadow: 0 0 0 4px rgba(255, 77, 79, 0.3);
}

.map-point:hover {
  transform: scale(1.2);
  box-shadow: 0 0 0 6px rgba(255, 77, 79, 0.5);
}

.map-point.highlighted {
  background: #1890ff;
  box-shadow: 0 0 0 4px rgba(24, 144, 255, 0.3);
  animation: pulse 2s infinite;
}

.map-point.disabled {
  background: #d9d9d9;
  cursor: not-allowed;
  box-shadow: 0 0 0 4px rgba(217, 217, 217, 0.3);
}

@keyframes pulse {
  0% {
    box-shadow: 0 0 0 4px rgba(24, 144, 255, 0.3);
  }
  70% {
    box-shadow: 0 0 0 10px rgba(24, 144, 255, 0);
  }
  100% {
    box-shadow: 0 0 0 4px rgba(24, 144, 255, 0.3);
  }
}

.point-tooltip {
  position: absolute;
  bottom: 100%;
  left: 50%;
  transform: translateX(-50%);
  background: white;
  padding: 10px;
  border-radius: 5px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  white-space: nowrap;
  margin-bottom: 10px;
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s ease;
  z-index: 100;
}

.map-point:hover .point-tooltip {
  opacity: 1;
  visibility: visible;
}

.point-tooltip h3 {
  margin: 0 0 5px 0;
  font-size: 14px;
  color: #333;
}

.point-tooltip p {
  margin: 0;
  font-size: 12px;
  color: #666;
}

.stats-container {
  display: flex;
  gap: 20px;
  margin-bottom: 40px;
}

.stat-card {
  flex: 1;
  background: white;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.stat-card h3 {
  margin-bottom: 15px;
  color: #333;
}

.rose-chart,
.bar-chart {
  height: 200px;
  background: #f0f0f0;
  border-radius: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #999;
}

.highlights-container {
  margin-bottom: 40px;
}

.highlights-container h2 {
  text-align: center;
  margin-bottom: 20px;
  color: #333;
}

.highlights-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
}

.highlight-card {
  background: white;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  text-align: center;
  transition: transform 0.3s ease;
}

.highlight-card:hover {
  transform: translateY(-5px);
}

.highlight-icon {
  font-size: 40px;
  margin-bottom: 10px;
}

.highlight-card h3 {
  margin-bottom: 5px;
  color: #333;
}

.highlight-value {
  font-size: 24px;
  font-weight: bold;
  color: #1890ff;
  margin-bottom: 5px;
}

.highlight-description {
  font-size: 14px;
  color: #666;
  margin: 0;
}

.timeline-container {
  margin-bottom: 40px;
}

.timeline-container h2 {
  text-align: center;
  margin-bottom: 20px;
  color: #333;
}

.timeline {
  background: white;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.timeline-item {
  display: flex;
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid #f0f0f0;
}

.timeline-item:last-child {
  margin-bottom: 0;
  padding-bottom: 0;
  border-bottom: none;
}

.timeline-year {
  width: 100px;
  font-weight: bold;
  color: #1890ff;
}

.timeline-event {
  width: 200px;
  font-weight: bold;
  color: #333;
}

.timeline-description {
  flex: 1;
  color: #666;
}

@media (max-width: 768px) {
  .stats-container {
    flex-direction: column;
  }
  
  .timeline-item {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .timeline-year,
  .timeline-event {
    width: 100%;
    margin-bottom: 5px;
  }
}
</style>