<template>
  <div class="about">
    <h1>This is an about page</h1>
    <h2>子应用导航</h2>
    <nav>
      <ul>
        <li><router-link to="/subapp-a">子应用A首页</router-link></li>
        <li><router-link to="/subapp-a/about">子应用A关于页</router-link></li>
        <li><router-link to="/subapp-b">子应用B首页</router-link></li>
        <li><router-link to="/subapp-b/about">子应用B关于页</router-link></li>
        <li><router-link to="/subapp-c">子应用C首页</router-link></li>
        <li><router-link to="/subapp-c/about">子应用C关于页</router-link></li>
      </ul>
    </nav>
  </div>
</template>

<style scoped>
.about {
  padding: 20px;
}
nav {
  margin-top: 20px;
}
ul {
  list-style-type: none;
  padding: 0;
}
li {
  margin: 10px 0;
}
a {
  color: #42b983;
  text-decoration: none;
}
a:hover {
  text-decoration: underline;
}
</style>
