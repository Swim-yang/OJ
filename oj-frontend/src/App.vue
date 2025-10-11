<template>
  <div id="app">
    <template v-if="route.path.startsWith('/user')">
      <router-view />
    </template>
    <!--  区分布局页面 全局引入  -->
    <template v-else>
      <BasicLayout />
    </template>
  </div>
</template>

<style>
#app {
}
</style>
<script setup lang="ts">
import BasicLayout from "@/layouts/BasicLayout.vue";
import { onMounted } from "vue";
import { useRoute } from "vue-router";
import "bytemd/dist/index.css";

const route = useRoute(); // 2. 调用函数获取当前路由对象

/**
 * 全局初始化函数，有全局单次调用的代码，都可以写在这里
 */
const doInt = () => {
  console.log("hello,欢迎来到我的项目");
};
onMounted(() => {
  doInt();
});
</script>
