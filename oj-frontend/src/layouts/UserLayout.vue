<template>
  <!-- 添加外层div布局 -->
  <div id="userLayout">
    <a-layout style="min-height: 100vh">
      <!--      class表示引入样式   -->
      <a-layout-header class="header">
        <a-space>
          <img src="../assets/oj-logo.png" class="logo" />
          <div>OJ</div>
        </a-space>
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
#userLayout {
  text-align: center;
}

#userLayout .header {
  margin-bottom: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.09);
}

#userLayout .content {
  background: linear-gradient(to right, #eee, #fff);
  padding: 20px;
  display: flex;
  justify-content: center; /* 水平居中 */
  align-items: center; /* 垂直居中 */
}
#userLayout .logo {
  /* 设置一个固定的高度，例如 40 像素 */
  height: 80px;

  /* 宽度可以设置为 auto，以保持图片原始的长宽比不变形 */
  width: auto;

  /* (可选) 确保图片在缩放时保持其内容完整性 */
  object-fit: contain;
}

#userLayout .footer {
  background: #efefef;
  padding: 16px;
  position: sticky;
  bottom: 0;
  left: 0;
  right: 0;
  text-align: center;
}
</style>
<script></script>
