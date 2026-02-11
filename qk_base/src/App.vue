<template>
  <nav>
    <ul>
      <li><router-link to="/">主应用首页</router-link></li>
      <li><router-link to="/subapp-a">子应用A首页</router-link></li>
      <li><router-link to="/subapp-a/about">子应用A关于页</router-link></li>
      <li><router-link to="/subapp-b">子应用B首页</router-link></li>
      <li><router-link to="/subapp-b/about">子应用B关于页</router-link></li>
      <li><router-link to="/subapp-c">子应用C首页</router-link></li>
      <li><router-link to="/subapp-c/about">子应用C关于页</router-link></li>
    </ul>
  </nav>
  <router-view v-slot="{ Component }">
    <keep-alive>
      <component :is="Component" />
    </keep-alive>
  </router-view>
  <!-- 子应用挂载点 -->
  <div id="subapp-viewport"></div>
</template>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
}

nav {
  padding: 30px;
}

nav a {
  font-weight: bold;
  color: #2c3e50;
}

nav a.router-link-exact-active {
  color: #42b983;
}

ul {
  display: flex;
  align-items: center;
  list-style: none;
}

li {
  margin-right: 10px;
}
</style>
