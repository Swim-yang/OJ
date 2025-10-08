<template>
  <div id="app">
    <BasicLayout />
  </div>
</template>

<style>
#app {
}
</style>
<script setup lang="ts">
import BasicLayout from "@/layouts/BasicLayout.vue";
import { useRouter } from "vue-router";
import { useStore } from "vuex";
import ACCESS_ENUM from "@/access/accessEnum";
import { onMounted } from "vue";

const store = useStore();
const router = useRouter();

/**
 * 全局初始化函数，有全局单次调用的代码，都可以写在这里
 */
const doInt = () => {
  console.log("hello,欢迎来到我的项目");
};
onMounted(() => {
  doInt();
});

router.beforeEach((to, from, next) => {
  if (to.meta?.access === ACCESS_ENUM.ADMIN) {
    if (store.state.user.loginUser?.userRole !== ACCESS_ENUM.ADMIN) {
      next("/noAuth");
      return;
    } else {
      next();
    }
  } else {
    next();
  }
});
</script>
