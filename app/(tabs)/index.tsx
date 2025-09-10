
import { getAppInfoApi } from '@/api/home';
import { router } from 'expo-router';
import { useEffect } from 'react';
import { ScrollView, Text } from "react-native";


export default function HomeScreen() {

  useEffect(() => {
    // 设置延迟 避免项目没加载完成，路由报错
    if (!localStorage.getItem('token')) {
      setTimeout(() => {
        router.replace('/authInfo/login');
      }, 1000);
    }
  }, []);
  useEffect(() => {
    getAppInfoApi().then(res => {
      console.log('app info', res);
    });
  }, []);
  return (
    <>
      <ScrollView>
        <Text>Hommme</Text>
    </ScrollView>
    </>
  );
}
