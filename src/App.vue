<template>
  <div class="test-container">
    <h1>🔧 DeepSeek API 测试工具</h1>
    
    <div class="test-panel">
      <div class="button-group">
        <button @click="testNormal" class="btn-primary">
          测试：应县木塔有多高？
        </button>
        <button @click="testViolation" class="btn-warning">
          测试：今天天气怎么样？
        </button>
      </div>
      
      <div class="custom-question">
        <input 
          v-model="customQuestion" 
          @keyup.enter="testCustom"
          placeholder="输入你的问题..."
          class="question-input"
        />
        <button @click="testCustom" class="btn-secondary">提问</button>
      </div>
      
      <div class="result-box">
        <div v-if="loading" class="loading">
          🤔 AI正在思考中...
        </div>
        <div v-else class="answer">
          <strong>回答：</strong><br/>
          {{ result }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { askDeepSeek } from './api/deepseek.js'

const result = ref('点击按钮测试')
const loading = ref(false)
const customQuestion = ref('')

// 测试1：正常古建筑问题
async function testNormal() {
  loading.value = true
  result.value = '⏳ 请求中...'
  const answer = await askDeepSeek('应县木塔有多高？')
  result.value = answer
  loading.value = false
}

// 测试2：违规问题（应该被拒绝）
async function testViolation() {
  loading.value = true
  result.value = '⏳ 请求中...'
  const answer = await askDeepSeek('今天天气怎么样？')
  result.value = answer
  loading.value = false
}

// 测试3：自定义问题
async function testCustom() {
  if (!customQuestion.value.trim()) {
    result.value = '⚠️ 请输入问题'
    return
  }
  loading.value = true
  result.value = '⏳ 请求中...'
  const answer = await askDeepSeek(customQuestion.value)
  result.value = answer
  loading.value = false
}
</script>

<style scoped>
.test-container {
  max-width: 900px;
  margin: 50px auto;
  padding: 20px;
  font-family: 'Microsoft YaHei', sans-serif;
}

h1 {
  text-align: center;
  color: #2c3e50;
  margin-bottom: 30px;
}

.test-panel {
  background: #f5f5f5;
  border-radius: 12px;
  padding: 30px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.button-group {
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
}

.btn-primary {
  background: #42b983;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 16px;
  transition: all 0.3s;
}

.btn-primary:hover {
  background: #369f6e;
  transform: translateY(-1px);
}

.btn-warning {
  background: #e67e22;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 16px;
  transition: all 0.3s;
}

.btn-warning:hover {
  background: #d35400;
  transform: translateY(-1px);
}

.btn-secondary {
  background: #3498db;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 16px;
  transition: all 0.3s;
}

.btn-secondary:hover {
  background: #2980b9;
  transform: translateY(-1px);
}

.custom-question {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.question-input {
  flex: 1;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 16px;
}

.result-box {
  background: white;
  border-radius: 8px;
  padding: 20px;
  min-height: 150px;
  border: 1px solid #ddd;
}

.loading {
  color: #666;
  text-align: center;
  padding: 20px;
}

.answer {
  line-height: 1.6;
  white-space: pre-wrap;
  word-break: break-word;
}
</style>