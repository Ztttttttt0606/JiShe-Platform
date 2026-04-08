<template>
  <div class="chat-container">
    <div class="chat-header">
      <h1>🤖 DeepSeek AI 助手</h1>
      <p>你好！我是DeepSeek，有什么可以帮你的？</p>
    </div>
    
    <div class="chat-messages">
      <div v-for="(msg, index) in messages" :key="index" :class="['message', msg.type]">
        <div class="message-bubble">
          <strong>{{ msg.type === 'user' ? '我' : 'AI' }}:</strong>
          <span>{{ msg.content }}</span>
        </div>
      </div>
      
      <div v-if="loading" class="message ai">
        <div class="message-bubble">
          <strong>AI:</strong>
          <span>思考中<span class="dot-animation">...</span></span>
        </div>
      </div>
    </div>
    
    <div class="input-container">
      <div class="chat-input">
        <input 
          v-model="question" 
          @keypress.enter="sendMessage"
          :disabled="loading"
          placeholder="输入你的问题，按回车发送..."
        />
        <button 
          @click="sendMessage" 
          :disabled="loading || !question.trim()"
          class="send-btn"
        >
          {{ loading ? '发送中...' : '发送' }}
        </button>
      </div>
      
    </div>
  </div>
</template>

<script>
import { sendToDeepSeek } from '../api/deepseek.js';

export default {
  name: 'AiChatBox',
  data() {
    return {
      question: '',           // 用户输入的问题
      loading: false,        // 是否正在等待AI回复
      messages: [            // 聊天记录
        {
          type: 'ai',
          content: '你好！我是DeepSeek AI助手，有什么可以帮助你的吗？'
        }
      ]
    };
  },
  methods: {
    async sendMessage() {
      const userQuestion = this.question.trim();
      if (!userQuestion || this.loading) return;
      
      // 1. 添加用户消息到聊天记录
      this.messages.push({
        type: 'user',
        content: userQuestion
      });
      
      // 2. 清空输入框
      this.question = '';
      
      // 3. 显示加载状态
      this.loading = true;
      
      try {
        // 4. 通过腾讯云函数调用DeepSeek（前端不暴露API Key）
        const result = await sendToDeepSeek(userQuestion);

        // 5. 处理成功或失败的响应
        if (result.success) {
          this.messages.push({
            type: 'ai',
            content: result.answer
          });
        } else {
          // API返回错误
          this.messages.push({
            type: 'ai',
            content: `❌ 错误：${result.error || '请求失败，请稍后重试'}`
          });
        }
        
      } catch (error) {
        // 7. 网络错误处理
        console.error('DeepSeek API 错误:', error);
        this.messages.push({
          type: 'ai',
          content: `❌ 网络错误：${error.message}。请检查网络连接或API Key是否正确。`
        });
      } finally {
        // 8. 关闭加载状态
        this.loading = false;
        
        // 9. 自动滚动到底部
        this.$nextTick(() => {
          const messagesDiv = document.querySelector('.chat-messages');
          if (messagesDiv) {
            messagesDiv.scrollTop = messagesDiv.scrollHeight;
          }
        });
      }
    }
  }
};
</script>

<style scoped>
.chat-container {
  max-width: 900px;
  width: 100%;
  height: 80vh;
  background: white;
  border-radius: 20px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.chat-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 20px 30px;
  text-align: center;
}

.chat-header h1 {
  font-size: 24px;
  margin-bottom: 8px;
}

.chat-header p {
  font-size: 14px;
  opacity: 0.9;
}

.chat-messages {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
  background: #f5f5f5;
}

.message {
  margin-bottom: 15px;
  animation: fadeIn 0.3s ease-in;
}

.message.user {
  text-align: right;
}

.message.ai {
  text-align: left;
}

.message-bubble {
  display: inline-block;
  max-width: 70%;
  padding: 10px 15px;
  border-radius: 18px;
  background: white;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

.message.user .message-bubble {
  background: #007bff;
  color: white;
}

.message.ai .message-bubble {
  background: white;
  color: #333;
}

.message-bubble strong {
  margin-right: 8px;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.dot-animation {
  animation: blink 1.4s infinite;
}

@keyframes blink {
  0%, 100% { opacity: 0.2; }
  50% { opacity: 1; }
}

.input-container {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 20px;
  background: white;
  border-top: 1px solid #e0e0e0;
}

.chat-input {
  display: flex;
  gap: 10px;
}

.chat-input input {
  flex: 1;
  padding: 12px 15px;
  border: 2px solid #e0e0e0;
  border-radius: 25px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.3s;
}

.chat-input input:focus {
  border-color: #007bff;
}

.chat-input input:disabled {
  background: #f5f5f5;
  cursor: not-allowed;
}

.send-btn {
  padding: 12px 25px;
  border: none;
  border-radius: 25px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.3s;
}

.send-btn {
  background: #007bff;
  color: white;
}

.send-btn:hover:not(:disabled) {
  background: #0056b3;
}

.send-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}
</style>