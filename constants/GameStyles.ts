import { StyleSheet } from 'react-native';
import { GameThemeColors } from './ThemeColors';

// 游戏风格公共样式
export const GameStyles = StyleSheet.create({
  // 容器样式
  container: {
    flex: 1,
    padding: 16,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  
  // 背景blob样式
  blobOne: {
    position: 'absolute',
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: GameThemeColors.primary,
    opacity: 0.15,
    top: -60,
    right: -60,
    ...GameThemeColors.shadows.card,
  },
  
  blobTwo: {
    position: 'absolute',
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: GameThemeColors.secondary,
    opacity: 0.12,
    bottom: -80,
    left: -80,
    shadowColor: GameThemeColors.shadow.secondary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 30,
    elevation: 15,
  },
  
  // 发光效果
  glowEffect: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: GameThemeColors.primary,
    shadowColor: GameThemeColors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 10,
  },
  
  // 卡片样式
  card: {
    marginHorizontal: 16,
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: GameThemeColors.background.card,
    borderWidth: 3,
    borderColor: GameThemeColors.border.active,
    ...GameThemeColors.shadows.card,
    position: 'relative',
  },
  
  cardGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  
  cardContent: {
    position: 'relative',
    zIndex: 1,
    backgroundColor: GameThemeColors.background.card,
    borderRadius: 22,
    margin: 2,
  },
  
  // Logo样式
  logo: {
    width: 64,
    height: 64,
    borderRadius: 16,
    marginBottom: 8,
    ...GameThemeColors.shadows.logo,
    borderWidth: 2,
    borderColor: GameThemeColors.border.primary,
  },
  
  // 标题样式
  title: {
    marginBottom: 6,
    textAlign: 'center',
    color: GameThemeColors.primary,
    fontWeight: 'bold',
    fontSize: 24,
    textShadowColor: GameThemeColors.primary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  
  subtitle: {
    marginBottom: 8,
    textAlign: 'center',
    color: GameThemeColors.text.primary,
  },
  
  // 输入框样式
  input: {
    marginBottom: 8,
    backgroundColor: GameThemeColors.background.input,
    borderColor: GameThemeColors.border.primary,
    ...GameThemeColors.shadows.input,
  },
  
  inputLabel: {
    color: GameThemeColors.text.primary,
    fontSize: 14,
    fontWeight: '500',
  },
  
  helperText: {
    color: GameThemeColors.text.primary,
    fontSize: 12,
    fontWeight: '400',
  },
  
  // 手机号输入容器
  phoneInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  countrySelector: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 8,
    backgroundColor: GameThemeColors.background.input,
    borderRadius: 14,
    marginRight: 8,
    borderWidth: 1,
    borderColor: GameThemeColors.border.primary,
    height: 50,
  },
  
  countryCode: {
    fontSize: 14,
    fontWeight: '500',
    color: GameThemeColors.primary,
    minWidth: 30,
  },
  
  dropdownArrow: {
    fontSize: 12,
    color: GameThemeColors.primary,
    marginLeft: 4,
  },
  
  phoneInput: {
    flex: 1,
  },
  
  // 按钮样式
  primaryButton: {
    borderRadius: 14,
    backgroundColor: GameThemeColors.button.primary.background,
    color: GameThemeColors.button.primary.text,
    ...GameThemeColors.shadows.button,
    borderWidth: 3,
    borderColor: GameThemeColors.button.primary.border,
  },
  
  buttonContent: {
    height: 52,
    paddingVertical: 8,
  },
  
  buttonLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  
  disabledButton: {
    backgroundColor: GameThemeColors.button.disabled.background,
    borderColor: GameThemeColors.button.disabled.border,
    shadowOpacity: 0,
  },
  
  disabledButtonLabel: {
    color: GameThemeColors.button.disabled.text,
    fontSize: 16,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  
  // OTP按钮样式
  otpButtonContainer: {
    marginLeft: 8,
    marginRight: 0,
    width: 70,
    paddingHorizontal: 0,
  },
  
  otpCodeStyle: {
    marginLeft: 8,
    marginRight: 0,
    width: 70,
    paddingHorizontal: 0,
  },
  
  otpButton: {
    backgroundColor: GameThemeColors.button.otp.background,
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 8,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: GameThemeColors.button.otp.border,
    ...GameThemeColors.shadows.input,
  },
  
  otpButtonDisabled: {
    backgroundColor: GameThemeColors.button.otpDisabled.background,
    borderColor: GameThemeColors.button.otpDisabled.border,
    shadowOpacity: 0,
  },
  
  otpButtonText: {
    color: GameThemeColors.button.otp.text,
    fontSize: 14,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  
  otpButtonTextDisabled: {
    color: GameThemeColors.button.otpDisabled.text,
  },
  
  // 链接样式
  linkText: {
    textAlign: 'center',
    color: GameThemeColors.text.primary,
  },
  
  linkTextAccent: {
    color: GameThemeColors.primary,
    fontWeight: 'bold',
  },
  
  // Snackbar样式
  snackbar: {
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    borderRadius: 8,
    marginHorizontal: 16,
    alignSelf: 'center',
    minWidth: 200,
    maxWidth: '80%',
    borderWidth: 2,
    borderColor: GameThemeColors.border.primary,
    ...GameThemeColors.shadows.input,
  },
  
  snackbarText: {
    textAlign: 'center',
    color: GameThemeColors.primary,
    fontSize: 14,
    paddingVertical: 8,
    fontWeight: '500',
  },
  
  snackbarWrapper: {
    position: 'absolute',
    bottom: '50%',
    left: 0,
    right: 0,
    zIndex: 1000,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
