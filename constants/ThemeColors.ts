// 黑金主题颜色配置
export const GameThemeColors = {
  // 主要颜色
  primary: '#FFD700',           // 金色
  secondary: '#FFA500',         // 橙金色
  accent: '#ff6b6b',            // 错误红色
  
  // 背景颜色
  background: {
    primary: '#0a0a0a',         // 深黑
    secondary: '#1a1a1a',       // 深灰黑
    tertiary: '#2a2a2a',        // 中灰黑
    card: 'rgba(26, 26, 26, 0.95)', // 卡片背景
    input: 'rgba(255, 215, 0, 0.1)', // 输入框背景
  },
  
  // 文字颜色
  text: {
    primary: '#ffffff',         // 主要文字（白色）
    secondary: 'rgba(255, 255, 255, 0.8)', // 次要文字
    muted: 'rgba(255, 255, 255, 0.6)',     // 弱化文字
    disabled: 'rgba(255, 255, 255, 0.3)',  // 禁用文字
    error: '#ff6b6b',           // 错误文字
  },
  
  // 边框颜色
  border: {
    primary: 'rgba(255, 215, 0, 0.3)',     // 主要边框
    active: 'rgba(255, 215, 0, 0.6)',      // 激活边框
    disabled: 'rgba(255, 255, 255, 0.2)',  // 禁用边框
  },
  
  // 阴影颜色
  shadow: {
    primary: '#FFD700',         // 金色阴影
    secondary: '#FFA500',       // 橙金色阴影
  },
  
  // 按钮颜色
  button: {
    primary: {
      background: '#FFD700',
      text: '#000000',
      border: 'rgba(255, 215, 0, 0.6)',
    },
    disabled: {
      background: 'rgba(255, 255, 255, 0.1)',
      text: 'rgba(255, 255, 255, 0.6)',
      border: 'rgba(255, 255, 255, 0.2)',
    },
    otp: {
      background: '#FFD700',
      text: '#000000',
      border: 'rgba(255, 215, 0, 0.6)',
    },
    otpDisabled: {
      background: 'rgba(255, 255, 255, 0.1)',
      text: 'rgba(255, 255, 255, 0.5)',
      border: 'rgba(255, 255, 255, 0.2)',
    },
  },
  
  // 图标颜色
  icon: {
    primary: '#FFD700',         // 主要图标颜色
    secondary: '#FFA500',       // 次要图标颜色
    muted: 'rgba(255, 255, 255, 0.6)', // 弱化图标
  },
  
  // 输入框主题配置
  inputTheme: {
    roundness: 14,
    colors: {
      primary: '#FFD700',
      onSurface: '#ffffff',
      surface: 'rgba(255, 215, 0, 0.1)',
      outline: 'rgba(255, 215, 0, 0.3)',
      onSurfaceVariant: '#ffffff',
      text: '#ffffff',
      error: '#ff6b6b',
    }
  },
  
  // 按钮主题配置
  buttonTheme: {
    colors: {
      primary: '#FFD700',
      onPrimary: '#000000',
    }
  },
  
  // 渐变配置
  gradients: {
    background: ['#0a0a0a', '#1a1a1a', '#2a2a2a'] as const,
    cardBorder: ['#FFD700', '#FFA500', '#FFD700'] as const,
  },
  
  // 阴影配置
  shadows: {
    card: {
      shadowColor: '#FFD700',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.4,
      shadowRadius: 20,
      elevation: 20,
    },
    input: {
     
    },
    button: {
      shadowColor: '#FFD700',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.8,
      shadowRadius: 15,
      elevation: 15,
    },
    logo: {
      shadowColor: '#FFD700',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.6,
      shadowRadius: 15,
      elevation: 15,
    },
  },
};
