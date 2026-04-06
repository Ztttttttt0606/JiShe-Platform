// src/api/deepseek.js
// DeepSeek API 调用封装

const DEEPSEEK_API_KEY = 'sk-3307e4e21a154f56a454b81299043558';

export async function askDeepSeek(question) {
    try {
        const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${DEEPSEEK_API_KEY}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: 'deepseek-chat',
                messages: [
                    { 
                        role: 'system', 
                        content: '你是一个专业的古建筑专家。你的回答必须遵守以下规则：1. 只回答与古建筑、应县木塔、中国传统文化相关的问题 2. 对于不相关的问题，统一回复："抱歉，我只能解答古建筑相关的问题哦" 3. 回答要专业、准确，体现古建筑知识的深度 4. 如果问到不确定的内容，如实告知"这个我暂时不确定，建议查阅专业文献"'
                    },
                    { role: 'user', content: question }
                ],
                temperature: 0.7,
                max_tokens: 500
            })
        });
        
        const data = await response.json();
        
        if (data.error) {
            console.error('API错误:', data.error);
            return 'AI服务暂时不可用，请稍后再试';
        }
        
        return data.choices[0].message.content;
        
    } catch (error) {
        console.error('请求失败:', error);
        return '网络错误，请检查连接后重试';
    }
}