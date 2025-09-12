import AsyncStorage from "@react-native-async-storage/async-storage";
import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse, InternalAxiosRequestConfig } from "axios";
import { router } from 'expo-router';
import { Alert } from 'react-native';

interface HttpResponse<T> {
  code: number;
  message: string;
  data: T;
}
// API基础URL - 根据环境配置
const API_BASE_URL =  'https://bet.ebag7.com/api'; // 生产环境

const axiosInstance: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// 请求拦截器
axiosInstance.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    try {
      // 从 AsyncStorage 获取语言设置
      const lang = await AsyncStorage.getItem('lang') || 'en';
      
      // 从 AsyncStorage 获取用户数据
      const userData = await AsyncStorage.getItem('user-storage');
      let token = '';
      
      if (userData) {
        try {
          const parsedData = JSON.parse(userData);
          token = parsedData?.state?.token || '';
        } catch (parseError) {
          console.warn('Failed to parse user data:', parseError);
        }
      }
      
      // 设置请求头
      config.headers.set('Content-Type', 'application/json');
      config.headers.set('Accept', 'application/json');
      config.headers.set('lang', lang);
      if (token) {
        config.headers.set('Authorization', token);
      }
      
      return config;
    } catch (error) {
      console.error('Request interceptor error:', error);
      return Promise.reject(error);
    }
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 响应拦截器
axiosInstance.interceptors.response.use(
  (response: AxiosResponse<HttpResponse<any>>) => {
    const { data } = response;

    const { code, message } = data;
   
    // 服务异常
    if (response.status === 502) {
      Alert.alert('服务异常', '服务器暂时无法访问，请稍后重试');
      return Promise.reject({ message: "服务异常" });
    }

    // 未找到
    if (response.status === 404) {
      Alert.alert('请求失败', `请求的资源不存在: ${response.config?.url}`);
      return Promise.reject({ message: `[404] ${response.config?.url}` });
    }
 
    // 成功响应处理
    if (response.status === 200) {
      switch (code) {
        case 1000:
          return data.data;
        default:
          return Promise.reject({ message, code, data });
      }
    }

    return response;
  },
  async (error) => {
    // console.error('Response error:', error);

    if (error.response?.status === 401) {
      try {
        // 清除本地存储的token
        await AsyncStorage.removeItem('user-storage');
        router.replace('/authInfo/login');
      } catch (storageError) {
        console.error('Failed to clear user storage:', storageError);
      }
      
      return Promise.reject({ message: '登录已过期，请重新登录' });
    }
    
    if (error.response?.status === 500) {
      Alert.alert('服务器错误', '服务器内部错误，请稍后重试');
      return Promise.reject({ message: '服务器错误' });
    }

    // 网络错误处理
    if (!error.response) {
      Alert.alert('网络错误', '请检查网络连接');
      return Promise.reject({ message: '网络连接失败' });
    }

    return Promise.reject({ 
      message: error.response?.data?.message || error.message || '请求失败' 
    });
  }
);

// 封装的请求函数
export default function request<T>(options: AxiosRequestConfig): Promise<T> {
  return axiosInstance.request<T>({
    ...options,
    method: options.method || "GET",
    url: options.url,
  }).then(response => response.data);
}

// 导出常用的HTTP方法
export const api = {
  get: <T>(url: string, config?: AxiosRequestConfig) => 
    request<T>({ ...config, method: 'GET', url }),
  
  post: <T>(url: string, data?: any, config?: AxiosRequestConfig) => 
    request<T>({ ...config, method: 'POST', url, data }),
  
  put: <T>(url: string, data?: any, config?: AxiosRequestConfig) => 
    request<T>({ ...config, method: 'PUT', url, data }),
  
  delete: <T>(url: string, config?: AxiosRequestConfig) => 
    request<T>({ ...config, method: 'DELETE', url }),
};

// 导出axios实例，用于特殊需求
export { axiosInstance };
