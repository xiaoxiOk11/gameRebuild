import request from "@/api/request.ts";


/** 
 * @returns 活动状态
 */ 
export function getActivityStatusApi() {
  return request({
    url: "/activity/activityConfig",
  });
}

// 
/**  
 * @returns 邀请活动
 */ 
export function getInviteTaskListApi() {
  return request({
    url: "/activity/inviteTask/index",
  });
}
/**  
 * @returns 邀请活动领取奖励
 */ 
export function reciveInviteTaskListApi(data) {
  return request({
    url: "/activity/inviteTask/submit",
    data,
    method:"POST"
  });
}

/**  
 * @returns 排行榜
 */ 
export function getRankListApi() {
  return request({
    url: "/activity/rank/list",
  });
}

/**   activity/sevenSign/sign
 * @returns 七日签到信息
 */ 
export function getSevenSignInfoApi() {
  return request({
    url: "/activity/sevenSign/info",
    method:"POST"
  });
}

/**    
 * @returns 七日签到
 */ 
export function signSevenDayHandleApi() {
  return request({
    url: "/activity/sevenSign/sign",
    method: "POST",
  });
}

/**    
 * @returns VIP奖励列表
 */ 
export function getVipRewardListApi() {
  return request({
    url: "/activity/bettingRebate/index",
  });
}

/**     
 * @returns  领取vip 升级奖励
 */ 
export function reciveVipRewardApi(data) {
  return request({
    url: "activity/bettingRebate/receive",
    method: "POST",
    data
  });
}

/**    
 * @returns  邀请充值奖励列表
 */ 
export function getInviteRechargeListApi() {
  return request({
    url: "activity/inviteRecharge/index",
  });
}
/**    
 * @returns  领取邀请充值奖励
 */ 
export function reciveInviteRechargeApi(data) {
  return request({
    url: "activity/inviteRecharge/submit",
    method: "POST",
    data
  });
}

/**   
 * @returns  连续充值奖励列表
 */ 
export function getRechargeRewardListApi() {
  return request({
    url: "activity/DeadineRecharge/index",
  });
}
/**   
 * @returns  领取充值奖励列表
 */ 
export function reciveRechargeRewardListApi(data) {
  return request({
    url: "activity/DeadineRecharge/submit",
    method: "POST",
    data
  });
}
/**   
 * @returns  红包列表
 */ 
export function getPrizeListApi() {
  return request({
    url: "activity/prizePackage/list",
  });
}

/**   
 * @returns 获取红包详情
 */ 
export function getPrizePackageInfo(data) {
  return request({
    url: "activity/prizePackage/info",
    params:data
  });
}
/**   
 * @returns 领取红包
 */ 
export function recivePackageAPi(data) {
  return request({
    url: "activity/prizePackage/open",
    method: "POST",
    data
  });
}
/**   
 * @returns 普通签到信息
 */ 
export function getNormalSignInfo() {
  return request({
    url: "activity/signIn/info",
  });
}
/**   
 * @returns 普通签到
 */ 
export function signNoramlHandle() {
  return request({
    url: "activity/signIn/signIn",
    method: "POST",
  });
}
/**   
 * @returns  转盘信息
 */ 
export function getLotteryInfo() {
  return request({
    url: "activity/lottery/info",
  });
}
/**   
 * @returns  转盘抽奖
 */ 
export function lotteryLotHandleApi() {
  return request({
    url: "activity/lottery/lottery",
    method: "POST",
  });
}
/**   activity/lottery/lottery
 * @returns 
 */ 
export function template() {
  return request({
    url: "",
    method: "POST",
  });
}