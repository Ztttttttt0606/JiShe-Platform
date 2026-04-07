// src/api/deepseek.js

// DeepSeek API 配置
const API_KEY = 'sk-3307e4e21a154f56a454b81299043558' // 替换为你的实际 API key
const API_URL = 'https://api.deepseek.com/v1/chat/completions'

export async function askDeepSeek(prompt, messages = []) {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [
          ...messages,
          { role: 'user', content: prompt }
        ],
        temperature: 0.7,
        max_tokens: 2000
      })
    })

    if (!response.ok) {
      throw new Error(`API 请求失败: ${response.status}`)
    }

    const data = await response.json()
    return data.choices[0].message.content
  } catch (error) {
    console.error('DeepSeek API 错误:', error)
    throw error
  }
}