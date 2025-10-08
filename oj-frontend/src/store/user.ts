//存储用户信息
import { StoreOptions } from "vuex";
import ACCESS_ENUM from "@/access/accessEnum";

const getters = {};

export default {
  state: () => ({
    loginUser: {
      username: "未登录",
      userRole: ACCESS_ENUM.NOT_AUTH,
    },
  }),
  getters,
  //actions用于处理异步操作 触发mutations的
  actions: {
    getLoginUser({ commit, state }, payload) {
      //todo: 这里应该调用接口获取用户信息
      commit("updateUser", payload);
    },
  },
  //mutations用于更改store中的状态
  mutations: {
    updateUser(state, payload) {
      state.loginUser = payload;
    },
  },
  namespaced: true,
} as StoreOptions<any>;
