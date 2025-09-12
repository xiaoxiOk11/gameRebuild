import { axiosInstance } from "../request";

/**
 * @returns appData 
 */ 
export function getAppInfoApi() {
  return axiosInstance({
    url: "/setting/app",
  });
}

/**
 * @returns homeBanner 
 */ 
export function getHomeBanner() {
  return axiosInstance({
    url: "/home/banner",
  });
}
/**
 * @returns 手机号注册
 **/ 
interface JoinRegisterData {
  country_code: string;
  invite_code: string;
  password: string;
  password2: string;
  phone: string;
  sms_code: string;
}
export function joinRegister(data: JoinRegisterData) {
  return axiosInstance({
    url: "/join/register",
    method: "POST",
    data,
  });
}
/**
 * @returns 邮箱注册
 */ 
export function emailRegister(data: any) {
  return axiosInstance({
    url: "/join/email/register",
    method: "POST",
    data,
  });
}
/**
 * @returns 手机发送验证码
 */ 
export function sendPhoneCode(data: any) {
  return axiosInstance({
    url: "/join/sms",
    method: "POST",
    data:data,
  });
}
/**
 * @returns 邮箱发送验证码
 */ 
export function sendEmailCode(data: any) {
  return axiosInstance({
    url: "/join/email/sms",
    method: "POST",
    data,
  });
}
/**
 * @returns 获取注册信息
 */ 
export function registerSetting() {
  return axiosInstance({
    url: "/setting/register",
  });
}

/**
 * @returns 登陆
}
 */ 
interface joinLogin {
  password: string;
  phone: string;
  country_code: string;
}
export function joinLogin(data: joinLogin) {
  return axiosInstance({
    url: "/join/login",
    method: "POST",
    data,
  });
}
/**
 * @returns 邮箱登陆
 */ 
export function emailLogin(data: any) {
  return axiosInstance({
    url: "/join/email/login",
    method: "POST",
    data,
  });
}
/**
 * @returns 获取区号
 */ 
export function countryApi(): any {
  return axiosInstance({
    url: "/setting/country",
  });
}

/** 
 * @returns 用户信息
 */ 
export function getUserInfo(): any {
  return axiosInstance({
    url: "/user/index",
  });
}

/**  
 * @returns 客服
 */ 
export function getService(): any {
  return axiosInstance({
    url: "/setting/customerService",
  });
}
/**   
 * @returns 公告
 */ 
export function getMarquee(): any {
  return axiosInstance({
    url: "/home/marquee",
  });
}

/**   
 * @returns 游戏列表
 */ 
export function getGameList() {
  return axiosInstance({
    url: "/apiGame/game/list",
  });
}


/**   
 * @returns 登录游戏
 */ 
export function loginGame(data: any) {
  return axiosInstance({
    url: "/apiGame/game/login",
    method: "POST",
    data
  });
}

/**   
 * @returns 检查游戏
 */ 
export function checkGame(data: any) {
  return axiosInstance({
    url: "/apiGame/game/check",
    method: "POST",
    data
  });
}
