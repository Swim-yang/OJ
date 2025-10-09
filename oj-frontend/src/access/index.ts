import ACCESS_ENUM from "@/access/accessEnum";
import router from "@/router";
import store from "@/store";
import checkAccess from "@/access/checkAccess";

router.beforeEach(async (to, from, next) => {
  console.log("登录用户信息", store.state.user.loginUser);
  // if (to.meta?.access === ACCESS_ENUM.ADMIN) {
  //   if (store.state.user.loginUser?.userRole !== ACCESS_ENUM.ADMIN) {
  //     next("/noAuth");
  //     return;
  //   } else {
  //     next();
  //   }
  // } else {
  //   next();
  // }
  // 获取当前登录用户信息 未登录或者登录用户
  const loginUser = store.state.user.loginUser;
  //如果之前没登录，自动登录
  if (!loginUser || !loginUser.userRole) {
    //加await是为了等用户登录成功之后，再执行后续的代码
    await store.dispatch("user/getLoginLogin");
  }
  //判断当前路由是否需要登录，如果没有设置，则不需要登录
  const needAccess = to.meta?.access ?? ACCESS_ENUM.NOT_LOGIN;
  // 要跳转的页面必须要登陆
  if (needAccess !== ACCESS_ENUM.NOT_LOGIN) {
    //如果没登陆或者没有用户角色，跳转到登录页面
    if (!loginUser || !loginUser.userRole) {
      //重定向 保证 用户登录成功之后跳转到应该的位置
      next(`/user/login?redirect=${to.fullPath}`);
      return;
    }
    //如果已经登陆了，但是权限不足，那么跳转到无权限页面
    if (!checkAccess(loginUser, needAccess as string)) {
      next("/noAuth");
      return;
    }
  }
  next();
});
