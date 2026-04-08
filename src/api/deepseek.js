// src/api/deepseek.js
const SCF_URL =
  import.meta.env.VITE_SCF_URL ||
  'https://1419866445-kibp0xei1r.ap-guangzhou.tencentscf.com/';

export async function sendToDeepSeek(question) {
    try {
        const response = await fetch(SCF_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ question: question })
        });
        
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data.success) {
            return { success: true, answer: data.answer };
        } else {
            return { success: false, error: data.error || '请求失败' };
        }
        
    } catch (error) {
        console.error('DeepSeek API 错误:', error);
        return { success: false, error: error.message };
    }
}