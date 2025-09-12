import React from 'react';
import { Dimensions, Image, StyleSheet, View } from 'react-native';
import Swiper from 'react-native-swiper';
import { GameThemeColors } from '../constants/ThemeColors';

const { width: screenWidth } = Dimensions.get('window');



interface BannerSwiperProps {
  data: any[];
}

export default function BannerSwiper({ data }: BannerSwiperProps) {
  return (
    <View style={styles.bannerContainer}>
      <Swiper
        style={styles.wrapper}
        showsButtons={false}        // 隐藏左右按钮，使用自定义样式
        autoplay={data.length > 1}  // 只有多个数据时才自动播放
        autoplayTimeout={3}        // 自动切换间隔（秒）
        loop={data.length > 1}     // 只有多个数据时才循环播放
        dotStyle={styles.dot}      // 未选中点样式
        scrollEnabled={data.length > 1} // 只有多个数据时才允许滚动
      >
        {data.map((banner, index) => (
          <View key={banner.id || index} style={styles.slide}>
            <Image 
              source={banner.banner_image} 
              style={styles.slideImage}
              resizeMode="cover"
            />
          </View>
        ))}
      </Swiper>
    </View>
  )
}

const styles = StyleSheet.create({
  bannerContainer: {
    height: 200,
    marginVertical: 16,
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
    ...GameThemeColors.shadows.card,
  },
  wrapper: {
    height: 200,
    borderRadius: 16,
  },
  slide: {
    flex: 1,
    position: 'relative',
  },
  slideImage: {
    width: '100%',
    height: '100%',
  },
  
  // 分页指示器样式 - 黑金主题
  dot: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 3,
    display: 'none',
  },
  
})