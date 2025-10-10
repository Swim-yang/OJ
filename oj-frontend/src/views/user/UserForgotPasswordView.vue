<template>
  <div id="userLoginView">
    <h2>用户忘记密码</h2>
    <a-form label-align="left" :model="form" @submit="handleSubmit">
      <a-form-item field="userAccount" label="账号">
        <a-input v-model="form.userAccount" placeholder="请输入账号" />
      </a-form-item>
      <a-form-item field="userPassword" tooltip="密码不少于8位" label="密码">
        <a-input-password
          v-model="form.userPassword"
          placeholder="请输入密码"
        />
      </a-form-item>
      <a-form-item>
        <a-space>
          <a-button html-type="submit" type="primary" style="width: 120px"
            >登录</a-button
          >
          <a-button
            html-type="button"
            @click="handleForgotPassword"
            type="primary"
            style="width: 120px"
            >忘记密码</a-button
          >
        </a-space>
      </a-form-item>
    </a-form>
  </div>
</template>

<script setup lang="ts">
import { reactive } from "vue";
import { UserControllerService, UserLoginRequest } from "../../../generated";
import message from "@arco-design/web-vue/es/message";
import { useRouter } from "vue-router";
import store from "@/store";
/**
 * 表单数据
 */
const form = reactive({
  userAccount: "",
  userPassword: "",
}) as UserLoginRequest;

const router = useRouter();
/**
 * 表单提交事件处理函数
 */
const handleSubmit = async () => {
  const res = await UserControllerService.userLoginUsingPost(form);
  if (res.code === 0) {
    alert("登录成功" + JSON.stringify(res.data));
    // 登录成功，存储用户信息
    store.commit("user/updateUser", res.data);
    // 登录成功，跳转到首页
    router.push({
      path: "/",
      replace: true,
    });
  } else {
    message.error("登录失败" + res.message);
  }
};

const handleForgotPassword = async () => {
  alert("忘记密码");
  // 忘记密码，跳转到忘记密码页面
  router.push({
    //todo 忘记密码页面未完成
    path: "/user/forgotPassword",
    replace: true,
  });
};
</script>
