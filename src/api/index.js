// src/api/index.js
// 统一API服务层

const API_BASE_URL =
  import.meta.env.VITE_SCF_URL ||
  'https://1419866445-kibp0xei1r.ap-guangzhou.tencentscf.com/';

// 地图数据接口
export async function getMapPoints() {
  try {
    const response = await fetch(`${API_BASE_URL}map-points`);
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('获取地图数据失败:', error);
    //  fallback to local data
    const localData = await import('../data/home-data.json');
    return localData.default.mapPoints;
  }
}

// 古建筑详情接口
export async function getBuildingDetail(buildingId) {
  try {
    const response = await fetch(`${API_BASE_URL}building-detail`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ buildingId })
    });
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('获取建筑详情失败:', error);
    //  fallback to local data
    const localData = await import('../data/home-data.json');
    return localData.default;
  }
}

// 建筑构件接口
export async function getBuildingComponents(buildingId) {
  try {
    const response = await fetch(`${API_BASE_URL}building-components`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ buildingId })
    });
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('获取建筑构件失败:', error);
    //  fallback to local data
    const localData = await import('../data/structure-descriptions.json');
    return localData.default;
  }
}

// AI解释接口
export async function getAIExplanation(componentId, componentName, buildingId) {
  try {
    const response = await fetch(`${API_BASE_URL}ai-explanation`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ componentId, componentName, buildingId })
    });
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('获取AI解释失败:', error);
    return { success: false, error: 'AI解释获取失败' };
  }
}

// 力学可视化数据接口
export async function getMechanicalData(buildingId, componentId) {
  try {
    const response = await fetch(`${API_BASE_URL}mechanical-data`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ buildingId, componentId })
    });
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('获取力学数据失败:', error);
    //  fallback to mock data
    return {
      success: true,
      data: {
        stressPoints: [
          { x: 0.2, y: 0.3, value: 0.8 },
          { x: 0.5, y: 0.5, value: 0.6 },
          { x: 0.8, y: 0.3, value: 0.7 }
        ],
        loadDistribution: [0.1, 0.2, 0.3, 0.2, 0.15, 0.05]
      }
    };
  }
}
