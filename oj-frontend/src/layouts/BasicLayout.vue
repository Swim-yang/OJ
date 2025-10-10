<template>
  <!-- 添加外层div布局 -->
  <div id="basicLayout">
    <a-layout style="min-height: 100vh">
      <!--      class表示引入样式   -->
      <a-layout-header class="header">
        <!--   引入导航栏组件布局     -->
        <GlobalHeader />
      </a-layout-header>
      <a-layout-content class="content">
        <router-view />
      </a-layout-content>
      <a-layout-footer class="footer">
        <a href="https://github.com/Swim-yang" target="_blank"
          >程序员杨盛旺github</a
        >
      </a-layout-footer>
    </a-layout>
  </div>
</template>
<!--scoped表示样式局限在类中-->
<style scoped>
#basicLayout {
}

#basicLayout .header {
  margin-bottom: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.09);
}

#basicLayout .content {
  background: linear-gradient(to right, #eee, #fff);
  padding: 20px;
}

#basicLayout .footer {
  background: #efefef;
  padding: 16px;
  position: sticky;
  bottom: 0;
  left: 0;
  right: 0;
  text-align: center;
}
</style>
<script>
import { defineComponent } from "vue";
import GlobalHeader from "@/components/GlobalHeader.vue";

export default defineComponent({
  components: { GlobalHeader },
});
</script>
