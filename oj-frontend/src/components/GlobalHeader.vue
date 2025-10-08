<template>
  <a-row id="globalHeader" class="grid-demo" align="center" :wrap="false">
    <a-col flex="auto">
      <a-menu
        mode="horizontal"
        :selected-keys="selectedKeys"
        @menu-item-click="doMenuClick"
      >
        <a-menu-item
          key="0"
          :style="{ padding: 0, marginRight: '38px' }"
          disabled
        >
          <div class="title-bar">
            <img class="logo" src="../assets/oj-logo.png" />
            <div class="title">OJ</div>
          </div>
        </a-menu-item>
        <!--      v-for 动态绑定routes中的key为path的值  -->
        <a-menu-item v-for="item in visibleRouters" :key="item.path">
          {{ item.name }}
        </a-menu-item>
      </a-menu>
    </a-col>
    <a-col flex="100px">
      <div>
        {{ store.state.user?.loginUser?.username ?? "未登录" }}
      </div>
    </a-col>
  </a-row>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
// 引入路由钩子函数
import { useRouter } from "vue-router";
// 引入vuex钩子函数
import { useStore } from "vuex";
import { routes } from "@/router/routes";
import checkAccess from "@/access/checkAccess";
import ACCESS_ENUM from "@/access/accessEnum";

const store = useStore();
// const loginUser = store.state.user?.loginUser;
const router = useRouter();
// 过滤出路由中需要显示的菜单项  动态属性
const visibleRouters = computed(() => {
  return router.options.routes.filter((item, index) => {
    if (item.meta?.hideInMenu) {
      return false;
    }
    //根据权限校验菜单
    if (
      !checkAccess(store.state.user.loginUser, item?.meta?.access as string)
    ) {
      return false;
    }
    return true;
  });
});

console.log(store.state.user.loginUser);
setTimeout(() => {
  store.dispatch("user/getLoginUser", {
    username: "张三",
    userRole: ACCESS_ENUM.ADMIN,
  });
}, 3000);
const doMenuClick = (key: string) => {
  router.push(
    {
      path: key,
    },
    {
      replace: true,
    }
  );
};

// 默认选中第一个菜单项 主页
const selectedKeys = ref(["/"]);
// 监听路由变化，动态更新选中菜单项
router.afterEach((to, from, failure) => {
  selectedKeys.value = [to.path];
});
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
.title-bar {
  display: flex;
  align-items: center;
}

.title-bar .logo {
  /* 设置一个固定的高度，例如 40 像素 */
  height: 40px;

  /* 宽度可以设置为 auto，以保持图片原始的长宽比不变形 */
  width: auto;

  /* (可选) 确保图片在缩放时保持其内容完整性 */
  object-fit: contain;
}

.title {
  color: #444;
  margin-left: 10px;
}
</style>
