import {axiosInstance} from "../request.ts";

/**
 * @returns   回收用户余额
 */ 
export function reLoadUserBalance(data) {
  return axiosInstance({
    url: "/user/returnUserBalance",
  });
}
/**
 * @returns   修改用户头像 
 */ 
export function getHomeAlertApi(data) {
  return request({
    url: "/home/alert",
  });
}
/**home/alert
 * @returns   修改用户头像 
 */ 
export function updateUserAvatar(data) {
  return request({
    url: "/user/setUserAvatar",
    method: "POST",
    data
  });
}
/**
 * @returns 获取用户头像 
 */ 
export function getUserAvatarList() {
  return request({
    url: "/user/userAvatarList",
  });
}
/**
 * @returns getPartnerList 
 */ 
export function getPartnerList() {
  return request({
    url: "/home/other",
  });
}
/**
 * @returns appData 
 */ 
export function getAppInfoApi() {
  return request({
    url: "/setting/app",
  });
}
/**
 * @returns 手机号注册
 */ 
export function joinRegister(data) {
  return request({
    url: "/join/register",
    method: "POST",
    data,
  });
}
/**
 * @returns 邮箱注册
 */ 
export function emailRegister(data) {
  return request({
    url: "/join/email/register",
    method: "POST",
    data,
  });
}
/**
 * @returns 手机发送验证码
 */ 
export function sendPhoneCode(data) {
  return request({
    url: "/join/sms",
    method: "POST",
    data:data,
  });
}
/**
 * @returns 邮箱发送验证码
 */ 
export function sendEmailCode(data) {
  return request({
    url: "/join/email/sms",
    method: "POST",
    data,
  });
}
/**
 * @returns 获取注册信息
 */ 
export function registerSetting() {
  return request({
    url: "/setting/register",
  });
}
/**
 * @returns 登陆
 */ 
export function joinLogin(data) {
  return request({
    url: "/join/login",
    method: "POST",
    data,
  });
}
/**
 * @returns 邮箱登陆
 */ 
export function emailLogin(data) {
  return request({
    url: "/join/email/login",
    method: "POST",
    data,
  });
}
/**
 * @returns 获取区号
 */ 
export function countryApi() {
  return request({
    url: "/setting/country",
  });
}

/** 
 * @returns 用户信息
 */ 
export function getUserInfo() {
  return request({
    url: "/user/index",
  });
}

/**  
 * @returns 客服
 */ 
export function getService() {
  return request({
    url: "/setting/customerService",
  });
}
/**   
 * @returns 公告
 */ 
export function getMarquee() {
  return request({
    url: "/home/marquee",
  });
}

/**   
 * @returns 游戏列表
 */ 
export function getGameList() {
  return request({
    url: "/apiGame/game/list",
  });
}


/**   
 * @returns 登录游戏
 */ 
export function loginGame(data) {
  return request({
    url: "/apiGame/game/login",
    method: "POST",
    data
  });
}

/**   
 * @returns 检查游戏
 */ 
export function checkGame(data) {
  return request({
    url: "/apiGame/game/check",
    method: "POST",
    data
  });
}

/** 
 * @returns 绑卡
 */ 
export function bindCard(data) {
  return request({
    url: "/user/attribute/bankcard",
    method: "POST",
    data,
  });
}
// 

/**  user/record/message
 * @returns 帐变记录
 */ 
export function getUserRecord(data) {
  return request({
    url: "/user/record/balance",
    method: "get",
    params:data,
  });
}


/**  
 * @returns 站内信消息记录
 */ 
export function getMsgListApi() {
  return request({
    url: "/user/record/message",
    method: "get",
    params: {
      size:50
    },
  });
}
// 
/**  
 * @returns 阅读站内信消息记录
 */ 
export function readMsgHandle(data) {
  return request({
    url: "/user/read",
    method: "post",
    data
  });
}


/**
 * @returns 绑定USDT地址
 */ 
export function bindUsdt(data) {
  return request({
    url: "/user/attribute/wallet",
    method: "POST",
    data
  });
}