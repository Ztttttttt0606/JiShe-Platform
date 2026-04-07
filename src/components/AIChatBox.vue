<template>
  <div class="ai-chat-container">
    <!-- 悬浮按钮 -->
    <div class="chat-toggle" @click="toggleChat" v-show="!isOpen">
      <span class="toggle-icon">🤖</span>
    </div>

    <!-- 聊天窗口 -->
    <div class="chat-window" v-show="isOpen" :style="windowStyle">
      <!-- 标题栏 -->
      <div class="chat-header" @mousedown="startDrag">
        <span class="header-icon">🏛️</span>
        <span class="header-title">古建筑AI助手</span>
        <div class="header-actions">
          <button class="action-btn" @click="clearHistory" title="清空记录">🗑️</button>
          <button class="action-btn" @click="toggleChat" title="关闭">✕</button>
        </div>
      </div>

      <!-- 消息列表 -->
      <div class="chat-messages" ref="messagesContainer">
        <div v-for="(msg, index) in messages" :key="index" :class="['message', msg.role]">
          <div class="message-avatar">{{ msg.role === 'user' ? '👤' : '🤖' }}</div>
          <div class="message-content">{{ msg.content }}</div>
        </div>
        <div v-if="loading" class="message assistant">
          <div class="message-avatar">🤖</div>
          <div class="message-content">思考中...</div>
        </div>
      </div>

      <!-- 输入区域 -->
      <div class="chat-input-area">
        <input
          v-model="question"
          @keyup.enter="sendQuestion"
          placeholder="问我关于古建筑的问题..."
          class="chat-input"
          :disabled="loading"
        />
        <button @click="sendQuestion" class="send-btn" :disabled="loading || !question.trim()">
          {{ loading ? '思考中' : '发送' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue'
import { askDeepSeek } from '@/api/deepseek.js'

const isOpen = ref(false)
const loading = ref(false)
const question = ref('')
const messages = ref([])
const messagesContainer = ref(null)

const windowStyle = ref({
  position: 'fixed',
  bottom: '80px',
  right: '20px',
  width: '360px',
  height: '480px'
})

let dragging = false
let dragStart = { x: 0, y: 0 }
let startPos = { x: 0, y: 0 }

function toggleChat() {
  isOpen.value = !isOpen.value
}

function clearHistory() {
  messages.value = []
  localStorage.removeItem('chatHistory')
  messages.value.push({
    role: 'assistant',
    content: '您好！我是古建筑AI助手。请问有什么可以帮您？'
  })
}

async function sendQuestion() {
  if (!question.value.trim() || loading.value) return

  const userQuestion = question.value.trim()
  messages.value.push({ role: 'user', content: userQuestion })
  question.value = ''
  loading.value = true

  await nextTick()
  if (messagesContainer.value) {
    messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
  }

  const answer = await askDeepSeek(userQuestion)

  messages.value.push({ role: 'assistant', content: answer })
  loading.value = false

  localStorage.setItem('chatHistory', JSON.stringify(messages.value))

  await nextTick()
  if (messagesContainer.value) {
    messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
  }
}

function startDrag(e) {
  if (!e.target.closest('.chat-header')) return
  dragging = true
  dragStart = { x: e.clientX, y: e.clientY }
  const rect = document.querySelector('.chat-window').getBoundingClientRect()
  startPos = { x: rect.left, y: rect.top }
  document.addEventListener('mousemove', onDrag)
  document.addEventListener('mouseup', stopDrag)
}

function onDrag(e) {
  if (!dragging) return
  const dx = e.clientX - dragStart.x
  const dy = e.clientY - dragStart.y
  windowStyle.value = {
    ...windowStyle.value,
    left: `${startPos.x + dx}px`,
    top: `${startPos.y + dy}px`,
    bottom: 'auto',
    right: 'auto'
  }
}

function stopDrag() {
  dragging = false
  document.removeEventListener('mousemove', onDrag)
  document.removeEventListener('mouseup', stopDrag)
}

onMounted(() => {
  const saved = localStorage.getItem('chatHistory')
  if (saved) {
    try {
      messages.value = JSON.parse(saved)
    } catch (e) {
      console.error('加载历史失败', e)
    }
  }
  if (messages.value.length === 0) {
    messages.value.push({
      role: 'assistant',
      content: '您好！我是古建筑AI助手。我可以回答关于古建筑、应县木塔、中国传统文化的问题。请问有什么可以帮您？'
    })
  }
})
</script>

<style scoped>
.ai-chat-container {
  font-family: 'Microsoft YaHei', sans-serif;
}

.chat-toggle {
  position: fixed;
  bottom: 20px;
  right: 20px;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: linear-gradient(135deg, #42b983, #2c5e4a);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(0,0,0,0.2);
  transition: transform 0.2s;
  z-index: 999;
}

.chat-toggle:hover {
  transform: scale(1.05);
}

.toggle-icon {
  font-size: 28px;
}

.chat-window {
  position: fixed;
  bottom: 80px;
  right: 20px;
  width: 360px;
  height: 480px;
  background: white;
  border-radius: 16px;
  box-shadow: 0 8px 24px rgba(0,0,0,0.15);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  z-index: 1000;
  border: 1px solid #e0e0e0;
}

.chat-header {
  background: linear-gradient(135deg, #2c3e50, #1a252f);
  color: white;
  padding: 12px 16px;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: move;
  user-select: none;
}

.header-icon {
  font-size: 20px;
}

.header-title {
  flex: 1;
  font-weight: 500;
  font-size: 14px;
}

.header-actions {
  display: flex;
  gap: 8px;
}

.action-btn {
  background: none;
  border: none;
  color: white;
  cursor: pointer;
  font-size: 14px;
  padding: 4px;
  border-radius: 4px;
  transition: background 0.2s;
}

.action-btn:hover {
  background: rgba(255,255,255,0.2);
}

.chat-messages {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  background: #f5f5f5;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.message {
  display: flex;
  gap: 10px;
  align-items: flex-start;
}

.message.user {
  flex-direction: row-reverse;
}

.message-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #e0e0e0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  flex-shrink: 0;
}

.message.user .message-avatar {
  background: #42b983;
}

.message.assistant .message-avatar {
  background: #2c3e50;
}

.message-content {
  max-width: 70%;
  padding: 10px 14px;
  border-radius: 18px;
  font-size: 13px;
  line-height: 1.5;
  word-break: break-word;
}

.message.user .message-content {
  background: #42b983;
  color: white;
  border-bottom-right-radius: 4px;
}

.message.assistant .message-content {
  background: white;
  color: #333;
  border-bottom-left-radius: 4px;
  box-shadow: 0 1px 2px rgba(0,0,0,0.1);
}

.chat-input-area {
  padding: 12px 16px;
  background: white;
  border-top: 1px solid #e0e0e0;
  display: flex;
  gap: 10px;
}

.chat-input {
  flex: 1;
  padding: 10px 14px;
  border: 1px solid #ddd;
  border-radius: 24px;
  font-size: 13px;
  outline: none;
  transition: border-color 0.2s;
}

.chat-input:focus {
  border-color: #42b983;
}

.send-btn {
  padding: 8px 20px;
  background: #42b983;
  color: white;
  border: none;
  border-radius: 24px;
  cursor: pointer;
  font-size: 13px;
  transition: background 0.2s;
}

.send-btn:hover:not(:disabled) {
  background: #369f6e;
}

.send-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}
</style>