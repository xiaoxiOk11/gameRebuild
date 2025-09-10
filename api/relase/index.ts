// 

import request from "@/api/request.ts";
/**
 * @returns 银行卡提现信息
 */ 
export function getBankWithdrawInfo(data) {
  return request({
    url: "/finance/bank/withdraw/index",
    method: "get",
  });
}

/** 
 * @returns 银行卡提现
 */ 
export function bankWithdrawApi(data) {
  return request({
    url: "/finance/bank/withdraw/submit",
      method: "POST",
    data
  });
}

/** 
 * @returns 银行卡提现记录
 */ 
export function bankWithdrawRecordApi(data) {
  return request({
    url: "/user/record/withdraw",
    method: "GET",
    params: data,
  });
}

/**  
 * @returns 银行卡充值记录
 */ 
export function bankRechargeRecordApi(data) {
  return request({
    url: "/user/record/recharge",
    method: "GET",
    params:data,
  });
}

/**  
 * @returns 银行卡充值信息
 */ 
export function bankRechargeInfoApi(data) {
  return request({
    url: "/finance/bank/recharge/index",
    method: "GET",
    params: data,
  });
}

/**  
 * @returns 银行卡充值
 */ 
export function bankRechargeSubApi(data) {
  return request({
    url: "/finance/bank/recharge/submit",
    method: "POSt",
    data: data,
  });
}

/**
 * @returns 获取钱包地址
 */ 
export function getUsdtAddress() {
  return request({
    url: "/finance/usdt/withdraw/index",
    method: "get",
  });
}


/**
 * @returns USDT提现
 */ 
export function usdtWithdrawApi(data) {
  return request({
    url: "/finance/usdt/withdraw/submit",
    method: "POST",
    data
  });
}
