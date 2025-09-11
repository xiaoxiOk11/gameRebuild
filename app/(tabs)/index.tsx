
import useUserStore from '@/store/useSotre';
import { router } from 'expo-router';
import { useEffect } from 'react';
import { ScrollView } from "react-native";
import { Text } from 'react-native-paper';


export default function HomeScreen() {
  const { token, setToken } = useUserStore();

  useEffect(() => {
    // 设置延迟 避免项目没加载完成，路由报错
    if (!token) {
      setTimeout(() => {
        router.replace('/authInfo/login');
      }, 1000);
    }
  }, []);



  return (
    <>
      <ScrollView style={{ padding: 10 }}>
        <Text>Home</Text>
      </ScrollView>
    </>
  );
}
