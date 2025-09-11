
import useUserStore from '@/store/useSotre';
import { router } from 'expo-router';
import { useEffect } from 'react';
import { ScrollView, Text } from "react-native";
import { Button } from 'react-native-paper';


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
 
  const btnPressHandle = ()=>{
    console.log(token)
    if(!token){
      setToken("123123")
    }
    console.log(222)
  }
  return (
    <>
      <ScrollView style={{ padding: 10 }}>
        <Text>Hommme</Text>
        <Button
          mode="contained"
          onPress={btnPressHandle}
          style={{ borderRadius: 5 }}
        >
          点击添加数据
        </Button>
    </ScrollView>
    </>
  );
}
