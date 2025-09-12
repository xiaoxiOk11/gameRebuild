
import { getGameList, getHomeBanner } from '@/api/home';
import BannerSwiper from '@/components/BannerSwiper';
import { GameThemeColors } from '@/constants/ThemeColors';
import useUserStore from '@/store/useSotre';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Animated,
  Dimensions,
  Image,
  ImageBackground,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');


// 轮播图数据
interface BannerItem {
  id: number;
  image: any;
  title: string;
  subtitle: string;
}
interface GameItem {
  id: number;
  name: string;
  icon: any;
}
interface GameList {
  id: number;
  name: string;
  cover: any;
  games: GameItem[];
}

export default function HomeScreen() {
  const { token ,updateUserInfo,userInfo} = useUserStore();
  const scrollX = React.useRef(new Animated.Value(0)).current;
  const [bannerData, setBannerData] = useState<BannerItem[]>([])
  const [gameList, setGameList] = useState<GameList[]>([])
  const [gameTypeIndex, setGameTypeIndex] = useState(0)
  useEffect(() => {
    // 设置延迟 避免项目没加载完成，路由报错
    if (!token) {
      setTimeout(() => {
        router.replace('/authInfo/login');
      }, 1000);
    }
    getGameListHandle()
    updateUserInfo()
  }, []);
  // 获取游戏数据
  const getGameListHandle = () => {
    getGameList().then((res: any) => {
      // console.log('游戏列表:', res);
      setGameList(res)
    })
    getHomeBanner().then((res: any) => {
      setBannerData(res);
    })
  }
  // 滚动文字动画
  useEffect(() => {
    const startAnimation = () => {
      // 重置动画值到起始位置
      scrollX.setValue(screenWidth);

      Animated.loop(
        Animated.sequence([
          Animated.timing(scrollX, {
            toValue: -screenWidth * 2, // 滚动到左侧
            duration: 15000, // 15秒滚动一次
            useNativeDriver: true,
          }),
          Animated.timing(scrollX, {
            toValue: screenWidth, // 重置到右侧起始位置
            duration: 0, // 立即重置
            useNativeDriver: true,
          })
        ]),
        { iterations: -1 } // 无限循环
      ).start();
    };

    // 延迟启动动画，确保组件完全渲染
    const timer = setTimeout(() => {
      startAnimation();
    }, 1000);

    return () => clearTimeout(timer);
  }, []);
  // 顶部导航栏
  const renderHeader = () => (
    <View style={styles.header}>
      <View style={styles.headerLeft}>
        <Image
          source={require('../../assets/images/ico.png')}
          style={styles.logoIcon}
        />
        <Text style={styles.logoText}>MGMClubs</Text>
      </View>
      <TouchableOpacity style={styles.downloadButton}>
        <Text style={styles.downloadIcon}>⬇</Text>
      </TouchableOpacity>
    </View>
  );
  // 主横幅 - 使用 BannerSwiper 组件
  const renderBanner = () => (

    <BannerSwiper data={bannerData} />
  );
  // 公告栏
  const renderAnnouncement = () => (
    <View style={styles.announcementContainer}>
      <View style={styles.marquee}>
        <Text style={styles.iconText}>📢</Text>
        <View style={styles.textContainer}>
          <Animated.View
            style={[
              styles.scrollTextContainer,
              {
                transform: [{ translateX: scrollX }]
              }
            ]}
          >
            <Text style={styles.text}>
              重要通知：系统将于今晚24:00进行维护，请提前保存数据！请各位用户提前保存重要数据，避免数据丢失！
            </Text>
          </Animated.View>
        </View>
      </View>
    </View>
  );
  // 用户信息
  const renderUserInfo = () => (
    <View style={styles.userInfoContainer}>
      <View style={styles.userInfoLeft}>
        <Image
          source={require('../../assets/images/home/user.png')}
          style={styles.userAvatar}
        />
        <View style={styles.userDetails}>
          <Text style={styles.username}>{userInfo.phone}</Text>
          <Text style={styles.balance}>₹ {userInfo.balance}</Text>
        </View>
      </View>
      <View style={styles.userActions}>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionIcon}>
            <Image source={require('../../assets/images/home/ico1.png')} style={styles.actionImage} />
          </Text>
          <Text style={styles.actionText}>Transfer</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton} onPress={() => router.push('/pay/recharge')}>
          <Text style={styles.actionIcon}>
            <Image source={require('../../assets/images/home/ico2.png')} style={styles.actionImage} />
          </Text>
          <Text style={styles.actionText}>Recharge</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton} onPress={() => router.push('/pay/withdrawal')}>
          <Text style={styles.actionIcon}>
            <Image source={require('../../assets/images/home/ico3.png')} style={styles.actionImage} />
          </Text>
          <Text style={styles.actionText}>Withdraw</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
  // 游戏分类
  const renderSidebar = () => (
    <View style={styles.sidebar}>
      {gameList.map((category, index) => (
        <TouchableOpacity
          key={category.id}
          style={[
            styles.categoryItem,
            gameTypeIndex === index && styles.categoryItemActive
          ]}
          onPress={() => setGameTypeIndex(index)}
        >
          <Image source={category.cover} style={styles.categoryIcon} />
          <Text style={[
            styles.categoryText,
            gameTypeIndex === index && styles.categoryTextActive
          ]}>
            {category.name}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  const renderGameGrid = () => (
    <ScrollView style={styles.gamesScorll}>

      <View style={styles.gameGrid}>
        {gameList[gameTypeIndex]?.games?.map((game) => (
          <TouchableOpacity key={game.id} style={styles.gameItem}>
            <View style={styles.gameImageContainer}>
              <Image source={game.icon} style={styles.gameImage} />
            </View>
          </TouchableOpacity>
        )) || []}
      </View>
    </ScrollView>

  );

  return (
    <ImageBackground
      source={require("../../assets/images/home/bg.png")}
      style={styles.container}
      resizeMode="center"

    >
      <StatusBar barStyle="light-content" backgroundColor={GameThemeColors.background.primary} />
      <View style={styles.background}>
        {renderHeader()}
        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
        >
          {renderBanner()}
          {renderAnnouncement()}
          {renderUserInfo()}
          <View style={styles.mainContent}>
            {renderSidebar()}
            {renderGameGrid()}
          </View>
        </ScrollView>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,

  },
  background: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 16,

  },
  gamesScorll: {
    flex: 1,
    height: 600,
    overflow: 'scroll'
  },

  // 顶部导航栏
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoIcon: {
    width: 24,
    height: 24,
    marginRight: 8,
  },
  logoText: {
    color: GameThemeColors.primary,
    fontSize: 18,
    fontWeight: 'bold',
    textShadowColor: GameThemeColors.primary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,

  },
  downloadButton: {
    padding: 8,
  },
  downloadIcon: {
    color: GameThemeColors.text.primary,
    fontSize: 20,
    fontWeight: 'bold',
  },


  // 公告栏
  announcementBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 215, 0, 0.1)',
    marginBottom: 16,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: GameThemeColors.border.primary,
  },
  announcementIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  announcementText: {
    color: GameThemeColors.text.primary,
    fontSize: 14,
    flex: 1,
  },

  // 用户信息区域
  userInfoContainer: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    backgroundColor: GameThemeColors.background.card,
    marginBottom: 16,
    padding: 16,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: GameThemeColors.border.primary,
    ...GameThemeColors.shadows.card,

  },
  userInfoLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  userAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
    borderWidth: 2,
    borderColor: GameThemeColors.primary,
  },
  userDetails: {
    flex: 1,
  },
  username: {
    color: GameThemeColors.text.primary,
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  balance: {
    color: GameThemeColors.primary,
    fontSize: 18,
    fontWeight: 'bold',
    textShadowColor: GameThemeColors.primary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 5,
  },
  userActions: {
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'space-between',
    marginTop: 10
  },
  actionButton: {
    alignItems: 'center',
    padding: 8,
    minWidth: 60,
  },
  actionIcon: {
    marginBottom: 4,
  },
  actionImage: {
    width: 50,
    height: 50,
  },
  actionText: {
    color: GameThemeColors.text.primary,
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
  },

  // 主要内容区域
  mainContent: {
    flexDirection: 'row',
    flex: 1,
    backgroundColor: '#000',
    padding: 12,
    borderRadius: 10,
    marginBottom: 20
  },

  // 左侧边栏
  sidebar: {
    width: 80,
    marginRight: 12,
  },
  categoryItem: {
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    marginBottom: 8,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.2)',
  },
  categoryItemActive: {
    backgroundColor: GameThemeColors.primary,
    borderColor: GameThemeColors.primary,
    ...GameThemeColors.shadows.button,
  },
  categoryIcon: {
    width: 40,
    height: 40,
    marginBottom: 4,
  },
  categoryText: {
    color: GameThemeColors.text.muted,
    fontSize: 10,
    fontWeight: 'bold',
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  categoryTextActive: {
    color: '#000000',
    fontWeight: 'bold',
  },

  // 游戏网格
  gameGrid: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 20,
  },
  gameItem: {
    width: (screenWidth - 120) / 4, // 减去边距和侧边栏宽度
    marginBottom: 12,
    alignItems: 'center',
  },
  gameImageContainer: {
    width: '100%',
    aspectRatio: 1,
  },
  gameImage: {
    width: '100%',
    height: '100%',
  },

  // 公告容器
  announcementContainer: {
    width: '100%',
    marginBottom: 16,
  },
  // Marquee 样式
  marquee: {
    backgroundColor: 'rgba(255, 215, 0, 0.1)',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: GameThemeColors.border.primary,
    height: 40,
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconText: {
    fontSize: 16,
    color: GameThemeColors.primary,
    zIndex: 1,
    flexShrink: 0,
  },
  textContainer: {
    flex: 1,
    overflow: 'hidden',
    height: 24,
    marginLeft: 8,
    position: 'relative',
  },
  scrollTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 24,
    position: 'absolute',
    top: 0,
    left: 0,
  },
  text: {
    color: GameThemeColors.text.primary,
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 24,
    flexShrink: 0,
  },
});
