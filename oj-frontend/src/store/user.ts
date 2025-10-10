//存储用户信息
import { StoreOptions } from "vuex";
import ACCESS_ENUM from "@/access/accessEnum";
import { UserControllerService } from "../../generated";

const getters = {};

export default {
  namespaced: true,
  state: () => ({
    loginUser: {
      username: "未登录",
      userRole: ACCESS_ENUM.NOT_LOGIN,
    },
  }),
  getters,
  //actions用于处理异步操作 触发mutations的
  actions: {
    async getLoginUser({ commit, state }, payload) {
      //调用接口获取用户信息
      const res = await UserControllerService.getLoginUserUsingGet();
      if (res.code === 0) {
        commit("updateUser", res.data);
      } else {
        commit("updateUser", {
          ...state.loginUser,
          userRole: ACCESS_ENUM.NOT_LOGIN,
        });
      }
    },
  },
  //mutations用于更改store中的状态
  mutations: {
    updateUser(state, payload) {
      state.loginUser = payload;
    },
  },
} as StoreOptions<any>;
