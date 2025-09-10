// 
import request from "@/api/request.ts";

/** 
 * @returns 用户团队报告Report
 */ 
export function getUserReportApi() {
  return request({
    url: "/user/record/team/report",
  });
}

/** 
 * @returns 用户团队报告v2
 */ 
export function getUserReportV2Api() {
  return request({
    url: "/user/record/team/report/v2",
  });
}


/** 
 * @returns 用户团队下级
 */ 
export function teamUserRecord(data) {
  return request({
    url: "/user/record/team/user",
    params:data
  });
}