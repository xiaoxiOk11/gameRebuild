// 使用示例文件 - 展示如何在组件中使用request工具

import request, { api } from './request';

// 定义API响应类型
interface UserInfo {
  id: string;
  name: string;
  email: string;
}

interface LoginResponse {
  token: string;
  user: UserInfo;
}

interface ApiResponse<T> {
  code: number;
  message: string;
  data: T;
}

// 使用方式1: 使用封装的request函数
export const loginUser = async (username: string, password: string): Promise<LoginResponse> => {
  return request<LoginResponse>({
    method: 'POST',
    url: '/auth/login',
    data: { username, password }
  });
};

// 使用方式2: 使用便捷的api方法
export const getUserInfo = async (): Promise<UserInfo> => {
  return api.get<UserInfo>('/user/profile');
};

export const updateUserInfo = async (userData: Partial<UserInfo>): Promise<UserInfo> => {
  return api.put<UserInfo>('/user/profile', userData);
};

export const deleteUser = async (userId: string): Promise<void> => {
  return api.delete<void>(`/user/${userId}`);
};

// 在组件中的使用示例
/*
import React, { useEffect, useState } from 'react';
import { View, Text, Button, Alert } from 'react-native';
import { getUserInfo, loginUser } from '@/api/example';

export default function UserProfile() {
  const [user, setUser] = useState<UserInfo | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    try {
      setLoading(true);
      const response = await loginUser('username', 'password');
      console.log('登录成功:', response);
      // 保存token到AsyncStorage
      await AsyncStorage.setItem('token', response.token);
    } catch (error) {
      console.error('登录失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadUserInfo = async () => {
    try {
      const userInfo = await getUserInfo();
      setUser(userInfo);
    } catch (error) {
      console.error('获取用户信息失败:', error);
    }
  };

  useEffect(() => {
    loadUserInfo();
  }, []);

  return (
    <View>
      <Text>用户信息: {user?.name}</Text>
      <Button title="登录" onPress={handleLogin} disabled={loading} />
    </View>
  );
}
*/
