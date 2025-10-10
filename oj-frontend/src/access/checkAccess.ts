import ACCESS_ENUM from "@/access/accessEnum";

/**
 * 检查用户是否有权限访问某个资源
 * @param loginUser 登录用户信息
 * @param needAccess 页面需要的权限
 * @returns {boolean} 是否有权限访问
 */
const checkAccess = (
  loginUser: { userRole?: string },
  needAccess = ACCESS_ENUM.NOT_LOGIN
): boolean => {
  // 获取当前登录用户的实际权限，默认为“未登录”
  const loginUserAccess = loginUser?.userRole ?? ACCESS_ENUM.NOT_LOGIN;

  // 1. 如果页面不需要登录 (NOT_LOGIN)，则任何人都可以访问
  if (needAccess === ACCESS_ENUM.NOT_LOGIN) {
    return true;
  }

  // 2. 如果页面需要用户登录 (USER) 才能访问
  if (needAccess === ACCESS_ENUM.USER) {
    // 只要用户不是“未登录”状态 (即 USER 或 ADMIN)，就有权限
    if (loginUserAccess === ACCESS_ENUM.NOT_LOGIN) {
      return false;
    }
  }

  // 3. 如果页面需要管理员 (ADMIN) 才能访问
  if (needAccess === ACCESS_ENUM.ADMIN) {
    // 必须是 ADMIN 角色才有权限
    if (loginUserAccess !== ACCESS_ENUM.ADMIN) {
      return false;
    }
  }

  // 4. 如果以上判断都通过了，则默认授予权限
  return true;
};

export default checkAccess;
