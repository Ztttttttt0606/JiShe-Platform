<template>
  <div id="app">
    <HomePage v-if="currentPage === 'home'" />
    <TowerPage v-else-if="currentPage === 'tower'" />
    <AiChatBox v-else-if="currentPage === 'chat'" />
  </div>
</template>

<script>
import HomePage from './components/HomePage.vue';
import TowerPage from './components/TowerPage.vue';
import AiChatBox from './components/AiChatBox.vue';

export default {
  name: 'App',
  components: {
    HomePage,
    TowerPage,
    AiChatBox
  },
  data() {
    return {
      currentPage: 'chat' // 默认显示问答页
    };
  },
  mounted() {
    // 监听路由变化
    window.addEventListener('hashchange', this.handleHashChange);
    // 初始化页面
    this.handleHashChange();
  },
  methods: {
    handleHashChange() {
      const hash = window.location.hash.substring(1);
      if (hash === 'tower') {
        this.currentPage = 'tower';
      } else if (hash === 'chat') {
        this.currentPage = 'chat';
      } else if (hash === 'home') {
        this.currentPage = 'home';
      } else {
        this.currentPage = 'chat';
      }
    }
  }
};
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
}

#app {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
}

@media (max-width: 768px) {
  #app {
    padding: 0;
  }
}
</style>