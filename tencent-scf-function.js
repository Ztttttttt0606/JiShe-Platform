// 腾讯云函数代码
// 此代码需要部署到腾讯云函数服务中

// 本地数据（作为 fallback）
const DEEPSEEK_API_KEY = process.env.DEEPSEEK_API_KEY;
const CORS_HEADERS = {
  'Content-Type': 'application/json',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization'
};

const localData = {
  mapPoints: [
    {
      "name": "应县木塔",
      "lng": 113.18,
      "lat": 39.57,
      "link": "/tower",
      "description": "世界现存最高最古老纯木结构楼阁式建筑"
    },
    {
      "name": "佛光寺",
      "lng": 113.45,
      "lat": 38.87,
      "link": "#",
      "disabled": true,
      "description": "唐代建筑，暂未开放"
    },
    {
      "name": "南禅寺",
      "lng": 113.55,
      "lat": 38.89,
      "link": "#",
      "disabled": true,
      "description": "唐代建筑，暂未开放"
    }
  ],
  structureDescriptions: {
    "pillar-1-1": {
      "hoverDesc": "应县木塔一层金柱，高8.3米，直径0.6米，采用松木材质，承担塔身竖向荷载。",
      "detailDesc": "一层金柱是应县木塔最主要的承重构件。柱高8.3米，直径0.6米，采用辽代本地松木。柱底置于石质柱础上，柱顶通过榫卯与斗拱连接。金柱共24根，沿塔身呈环形排列，形成直径为12米的承重环。"
    },
    "pillar-1-2": {
      "hoverDesc": "应县木塔一层银柱，高8.3米，直径0.55米，采用松木材质，辅助金柱承重。",
      "detailDesc": "一层银柱是辅助承重构件。柱高8.3米，直径0.55米，位于金柱之间，共24根。银柱与金柱通过横枋连接，形成稳定的空间受力体系。"
    },
    "beam-1-1": {
      "hoverDesc": "应县木塔一层主梁，跨度6米，采用榆木材质，承担一层楼面荷载。",
      "detailDesc": "一层主梁位于柱顶，连接金柱和银柱。梁长6米，截面为矩形，高0.4米，宽0.3米。梁上铺设木板形成一层楼面。"
    },
    "dougong-1-1": {
      "hoverDesc": "应县木塔一层斗拱，共60朵，每朵由30-50个构件组成，起承重和减震作用。",
      "detailDesc": "应县木塔一层的斗拱最为壮观。每朵斗拱由华拱、昂、斗、升等构件组成，构件之间通过榫卯连接，不用一钉一铁。斗拱不仅承托屋檐，还能在地震时通过构件之间的摩擦和位移消耗能量，起到减震作用。"
    }
  }
};

exports.main = async (event) => {
    // 处理CORS预检请求
    if (event.httpMethod === 'OPTIONS') {
        return {
            statusCode: 200,
            headers: CORS_HEADERS,
            body: JSON.stringify({ success: true })
        };
    }
    
    // 解析请求路径（兼容函数URL的完整路径）
    const path = event.path || event.requestContext?.path || '/';
    const pathParts = path.split('/').filter(Boolean);
    const endpoint = pathParts[pathParts.length - 1] || '';
    
    try {
        // 处理不同的API端点
        switch (endpoint) {
            case 'map-points':
                return handleMapPoints();
            case 'building-detail':
                return handleBuildingDetail(event);
            case 'building-components':
                return handleBuildingComponents(event);
            case 'ai-explanation':
                return handleAIExplanation(event);
            case 'mechanical-data':
                return handleMechanicalData(event);
            default:
                // 兼容旧的DeepSeek API调用
                return handleDeepSeek(event);
        }
    } catch (error) {
        console.error('处理请求时出错:', error);
        return {
            statusCode: 500,
            headers: CORS_HEADERS,
            body: JSON.stringify({ success: false, error: error.message || '服务器内部错误' })
        };
    }
};

// 处理地图数据请求
async function handleMapPoints() {
    return {
        statusCode: 200,
        headers: CORS_HEADERS,
        body: JSON.stringify(localData.mapPoints)
    };
}

// 处理建筑详情请求
async function handleBuildingDetail(event) {
    let requestBody;
    try {
        requestBody = JSON.parse(event.body || '{}');
    } catch (error) {
        requestBody = {};
    }
    
    const { buildingId } = requestBody;
    
    // 这里可以根据buildingId返回不同的建筑详情
    // 目前返回默认的应县木塔数据
    return {
        statusCode: 200,
        headers: CORS_HEADERS,
        body: JSON.stringify({
            id: buildingId || 'yingxian-pagoda',
            name: '应县木塔',
            description: '世界现存最高最古老纯木结构楼阁式建筑',
            year: '1056年',
            height: '67.31米',
            structure: '纯木结构',
            location: '山西省朔州市应县'
        })
    };
}

// 处理建筑构件请求
async function handleBuildingComponents(event) {
    let requestBody;
    try {
        requestBody = JSON.parse(event.body || '{}');
    } catch (error) {
        requestBody = {};
    }
    
    const { buildingId } = requestBody;
    
    // 这里可以根据buildingId返回不同的建筑构件
    // 目前返回默认的应县木塔构件数据
    return {
        statusCode: 200,
        headers: CORS_HEADERS,
        body: JSON.stringify(localData.structureDescriptions)
    };
}

// 处理AI解释请求
async function handleAIExplanation(event) {
    let requestBody;
    try {
        requestBody = JSON.parse(event.body || '{}');
    } catch (error) {
        return {
            statusCode: 400,
            headers: CORS_HEADERS,
            body: JSON.stringify({ success: false, error: '无效的请求参数' })
        };
    }
    
    const { componentId, componentName, buildingId } = requestBody;
    
    if (!componentId || !componentName) {
        return {
            statusCode: 400,
            headers: CORS_HEADERS,
            body: JSON.stringify({ success: false, error: '缺少必要参数' })
        };
    }
    
    try {
        if (!DEEPSEEK_API_KEY) {
            throw new Error('未配置 DEEPSEEK_API_KEY 环境变量');
        }

        // 调用DeepSeek API获取详细解释
        const deepSeekResponse = await fetch('https://api.deepseek.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${DEEPSEEK_API_KEY}`
            },
            body: JSON.stringify({
                model: 'deepseek-chat',
                messages: [
                    {
                        role: 'system',
                        content: '你是一个古建筑专家，擅长解释中国传统建筑的结构和历史。请提供详细、专业但通俗易懂的解释。'
                    },
                    {
                        role: 'user',
                        content: `请详细解释${buildingId || '应县木塔'}中的${componentName}（构件ID: ${componentId}），包括其结构特点、功能作用、历史背景和建筑意义。`
                    }
                ],
                temperature: 0.7,
                max_tokens: 1500
            })
        });
        
        if (!deepSeekResponse.ok) {
            throw new Error(`DeepSeek API 错误: ${deepSeekResponse.status}`);
        }
        
        const deepSeekData = await deepSeekResponse.json();
        const explanation = deepSeekData.choices?.[0]?.message?.content || '未获取到详细解释';
        
        return {
            statusCode: 200,
            headers: CORS_HEADERS,
            body: JSON.stringify({ success: true, explanation })
        };
        
    } catch (error) {
        console.error('调用DeepSeek API时出错:', error);
        return {
            statusCode: 500,
            headers: CORS_HEADERS,
            body: JSON.stringify({ success: false, error: error.message || 'AI解释获取失败' })
        };
    }
}

// 处理力学可视化数据请求
async function handleMechanicalData(event) {
    let requestBody;
    try {
        requestBody = JSON.parse(event.body || '{}');
    } catch (error) {
        requestBody = {};
    }
    
    const { buildingId, componentId } = requestBody;
    
    // 生成模拟的力学数据
    const generateMechanicalData = () => {
        const stressPoints = [];
        const loadDistribution = [];
        
        // 生成应力点数据
        for (let i = 0; i < 10; i++) {
            stressPoints.push({
                x: Math.random(),
                y: Math.random(),
                value: Math.random()
            });
        }
        
        // 生成荷载分布数据
        for (let i = 0; i < 6; i++) {
            loadDistribution.push(parseFloat((Math.random() * 0.3).toFixed(2)));
        }
        
        // 归一化处理
        const totalLoad = loadDistribution.reduce((sum, val) => sum + val, 0);
        const normalizedLoad = loadDistribution.map(val => parseFloat((val / totalLoad).toFixed(2)));
        
        return {
            stressPoints,
            loadDistribution: normalizedLoad
        };
    };
    
    return {
        statusCode: 200,
        headers: CORS_HEADERS,
        body: JSON.stringify({
            success: true,
            data: generateMechanicalData()
        })
    };
}

// 处理旧的DeepSeek API调用
async function handleDeepSeek(event) {
    let requestBody;
    try {
        requestBody = JSON.parse(event.body || '{}');
    } catch (error) {
        return {
            statusCode: 400,
            headers: CORS_HEADERS,
            body: JSON.stringify({ success: false, error: '无效的请求参数' })
        };
    }
    
    const { question } = requestBody;
    
    if (!question) {
        return {
            statusCode: 400,
            headers: CORS_HEADERS,
            body: JSON.stringify({ success: false, error: '缺少问题参数' })
        };
    }
    
    try {
        if (!DEEPSEEK_API_KEY) {
            throw new Error('未配置 DEEPSEEK_API_KEY 环境变量');
        }

        // 调用DeepSeek API
        const deepSeekResponse = await fetch('https://api.deepseek.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${DEEPSEEK_API_KEY}`
            },
            body: JSON.stringify({
                model: 'deepseek-chat',
                messages: [
                    {
                        role: 'user',
                        content: question
                    }
                ],
                temperature: 0.7,
                max_tokens: 1000
            })
        });
        
        if (!deepSeekResponse.ok) {
            throw new Error(`DeepSeek API 错误: ${deepSeekResponse.status}`);
        }
        
        const deepSeekData = await deepSeekResponse.json();
        const answer = deepSeekData.choices?.[0]?.message?.content || '未获取到回答';
        
        return {
            statusCode: 200,
            headers: CORS_HEADERS,
            body: JSON.stringify({ success: true, answer })
        };
        
    } catch (error) {
        console.error('调用DeepSeek API时出错:', error);
        return {
            statusCode: 500,
            headers: CORS_HEADERS,
            body: JSON.stringify({ success: false, error: error.message || '服务器内部错误' })
        };
    }
};
