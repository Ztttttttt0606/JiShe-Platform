<template>
  <div>
    <!-- 测试区域 -->
    <div class="test-container">
      <h1>🔧 古建筑可视化平台 - 开发中</h1>
      
      <div class="test-panel">
        <h2>DeepSeek API 测试</h2>
        <div class="button-group">
          <button @click="testAPI('应县木塔有多高？')">测试：应县木塔有多高？</button>
          <button @click="testAPI('什么是斗拱？')">测试：什么是斗拱？</button>
          <button @click="testAPI('今天天气怎么样？')">测试：违规问题</button>
        </div>
        <div class="custom-question">
          <input v-model="customQuestion" placeholder="输入你的问题..." />
          <button @click="testAPI(customQuestion)">提问</button>
        </div>
        <div class="result-box">
          <strong>回答：</strong><br/>
          <div v-if="loading">🤔 AI正在思考中...</div>
          <div v-else>{{ result }}</div>
        </div>
      </div>
    </div>

    <!-- AI 悬浮框 -->
    <AIChatBox />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { askDeepSeek } from '@/api/deepseek.js'
import AIChatBox from '@/components/AIChatBox.vue'

const result = ref('点击按钮测试')
const loading = ref(false)
const customQuestion = ref('')

async function testAPI(question) {
  if (!question) return
  loading.value = true
  result.value = '请求中...'
  const answer = await askDeepSeek(question)
  result.value = answer
  loading.value = false
}
</script>

<style scoped>
.test-container {
  max-width: 800px;
  margin: 50px auto;
  padding: 20px;
  font-family: 'Microsoft YaHei', sans-serif;
}
h1 { text-align: center; color: #2c3e50; }
.test-panel {
  background: #f5f5f5;
  border-radius: 12px;
  padding: 30px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}
.button-group { display: flex; gap: 10px; flex-wrap: wrap; margin: 15px 0; }
button {
  background: #42b983;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
}
input { width: 70%; padding: 8px; margin-right: 10px; border: 1px solid #ddd; border-radius: 6px; }
.result-box {
  background: white;
  border-radius: 8px;
  padding: 20px;
  margin-top: 20px;
  min-height: 100px;
}
</style>