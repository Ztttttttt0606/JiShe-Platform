# API 文档

## 简介

本文档描述了如何从其他网页调用我们的 API 接口，该接口基于 DeepSeek AI 提供智能分析功能。

## API 端点

### 主 API 端点

```
https://1419866445-ksh1bw43br.ap-guangzhou.tencentscf.com/
```

## 请求方式

### POST 请求

**请求 URL**:
```
https://1419866445-ksh1bw43br.ap-guangzhou.tencentscf.com/
```

**请求头**:
```
Content-Type: application/json
Authorization: Bearer {your_api_key}
```

**请求体**:
```json
{
  "model": "deepseek-chat",
  "messages": [
    {
      "role": "system",
      "content": "你是一个专业、友好、乐于助人的AI助手。"
    },
    {
      "role": "user",
      "content": "你的问题或要分析的内容"
    }
  ],
  "temperature": 0.7,
  "max_tokens": 2000,
  "stream": false
}
```

## 响应格式

### 成功响应

```json
{
  "choices": [
    {
      "message": {
        "role": "assistant",
        "content": "AI 的回答内容"
      }
    }
  ]
}
```

### 错误响应

```json
{
  "error": {
    "message": "错误信息"
  }
}
```

## 从其他网页调用 API

### JavaScript 示例

```javascript
async function callDeepSeekAPI(question) {
  try {
    const response = await fetch('https://1419866445-ksh1bw43br.ap-guangzhou.tencentscf.com/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer {your_api_key}'
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [
          {
            role: 'system',
            content: '你是一个专业、友好、乐于助人的AI助手。'
          },
          {
            role: 'user',
            content: question
          }
        ],
        temperature: 0.7,
        max_tokens: 2000,
        stream: false
      })
    });
    
    const data = await response.json();
    return data.choices[0].message.content;
  } catch (error) {
    console.error('API 调用错误:', error);
    return 'API 调用失败，请重试';
  }
}

// 使用示例
callDeepSeekAPI('请分析应县木塔的结构特点')
  .then(answer => {
    console.log('AI 回答:', answer);
  });
```

### jQuery 示例

```javascript
function callDeepSeekAPI(question) {
  return $.ajax({
    url: 'https://1419866445-ksh1bw43br.ap-guangzhou.tencentscf.com/',
    type: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer {your_api_key}'
    },
    data: JSON.stringify({
      model: 'deepseek-chat',
      messages: [
        {
          role: 'system',
          content: '你是一个专业、友好、乐于助人的AI助手。'
        },
        {
          role: 'user',
          content: question
        }
      ],
      temperature: 0.7,
      max_tokens: 2000,
      stream: false
    }),
    dataType: 'json'
  });
}

// 使用示例
callDeepSeekAPI('请分析应县木塔的结构特点')
  .done(function(data) {
    console.log('AI 回答:', data.choices[0].message.content);
  })
  .fail(function(error) {
    console.error('API 调用错误:', error);
  });
```

## CORS 配置

为了确保其他网页能够调用我们的 API，云函数需要正确配置 CORS（跨域资源共享）。以下是云函数 CORS 配置的示例：

```javascript
// 云函数中的 CORS 配置
const cors = require('cors')({
  origin: '*', // 允许所有来源，生产环境中应该设置为特定的域名
  methods: ['POST'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
});

// 在请求处理中使用
app.use(cors);
```

## 注意事项

1. **API Key 安全**：不要在前端代码中硬编码 API Key，应该通过后端服务调用 API。
2. **请求频率**：注意控制 API 请求频率，避免超过 DeepSeek API 的速率限制。
3. **错误处理**：实现适当的错误处理，确保 API 调用失败时能够优雅处理。
4. **响应时间**：AI 分析可能需要一定时间，实现适当的加载状态提示。

## 测试 API

你可以使用以下工具测试 API：

1. **Postman**：创建一个 POST 请求，设置正确的请求头和请求体。
2. **curl**：使用命令行工具测试 API。

### curl 测试示例

```bash
curl -X POST \
  https://1419866445-ksh1bw43br.ap-guangzhou.tencentscf.com/ \
  -H 'Content-Type: application/json' \
  -H 'Authorization: Bearer {your_api_key}' \
  -d '{
    "model": "deepseek-chat",
    "messages": [
      {
        "role": "system",
        "content": "你是一个专业、友好、乐于助人的AI助手。"
      },
      {
        "role": "user",
        "content": "请分析应县木塔的结构特点"
      }
    ],
    "temperature": 0.7,
    "max_tokens": 2000,
    "stream": false
  }'
```
