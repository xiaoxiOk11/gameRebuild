import { countryApi, joinLogin } from '@/api/home';
import CountryModal from '@/components/CountryModal';
import { GameStyles } from '@/constants/GameStyles';
import { GameThemeColors } from '@/constants/ThemeColors';
import useUserStore from '@/store/useSotre';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Link, router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Button, Card, HelperText, Portal, Snackbar, Text, TextInput } from 'react-native-paper';

export default function LoginScreen() {
  // 账号相关状态
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [touched, setTouched] = useState<{ username: boolean; password: boolean }>({
    username: false,
    password: false,
  });
  const { setToken,setUserInfo ,selectedCountry,setSelectedCountry} = useUserStore();
  // 国家相关状态
  const [countries, setCountries] = useState<any[]>([]);
  const [showCountryModal, setShowCountryModal] = useState(false);
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  // login 事件
  const onLogin = async () => {
    setSubmitting(true);

    if (!username || !password) {
      changeSnackbarVisible(true, "请输入账号和密码")
      setSubmitting(false);
      return;
    }

    joinLogin({
      country_code: selectedCountry.code,
      phone: username,
      password
    }).then((res: any) => {
      changeSnackbarVisible(true, "登录成功！")
      setSnackbarVisible(true);
      setToken(res.accessToken);
      setUserInfo(res.userInfo)
      router.replace("/");
    }).catch((err: any) => {

      changeSnackbarVisible(true, err.message)
    }).finally(() => {
      setSubmitting(false);
    });
  };

  // 提示
  const changeSnackbarVisible = (type: boolean, message: string) => {
    setSnackbarMessage(message);
    setSnackbarVisible(type);
  };
  useEffect(() => {

    countryApi().then((res: any) => {
      // 将国家数据保存到本地状态
      if (res && Array.isArray(res)) {
        setCountries(res);
        // 默认选择第一个国家
        if(!selectedCountry || !res.find((item:any)=>item.id === selectedCountry.id)){
          setSelectedCountry(res[0]);
        }
      }
    })
  }, []); // 空依赖数组

  // 监听selectedCountry变化
  useEffect(() => {
    if (selectedCountry.preg) {
      vertifyPhoneHandle(username)
    }
  }, [selectedCountry]);
  // 国家选择方法
  const handleCountrySelect = (country: any) => {
    setSelectedCountry(country);
    setShowCountryModal(false);
  };

  const usernameError = touched.username && username.trim().length < 3;
  const passwordError = touched.password && password.length < 6;

  const [telRegFlag, setTelRegFlag] = useState(false)
  // 校验输入
  const inputTelHandle = (text: string) => {
    setUsername(text);
    vertifyPhoneHandle(text)
  };
  const vertifyPhoneHandle = (text: any) => {
    let flag = false
    let regexPattern = selectedCountry.preg
    if (typeof regexPattern === 'string') {
      // 移除开头和结尾的斜杠，并处理转义字符
      regexPattern = regexPattern.replace(/^\/|\/$/g, '');
      // 处理双重转义的字符
      regexPattern = regexPattern.replace(/\\\//g, '/');
    }
    const regexPatternRes = new RegExp(regexPattern)
    regexPatternRes.test(text) ? setTelRegFlag(true) : setTelRegFlag(false)
  }
  return (
    <LinearGradient
      colors={GameThemeColors.gradients.background}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={GameStyles.container}
    >
      <View style={GameStyles.blobOne} />
      <View style={GameStyles.blobTwo} />
      <View style={GameStyles.glowEffect} />
      <View style={GameStyles.card}>
        <LinearGradient
          colors={GameThemeColors.gradients.cardBorder}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={GameStyles.cardGradient}
        />
        <View style={GameStyles.cardContent}>
          <Card.Content>
          <View style={{ alignItems: "center", marginBottom: 8 }}>
            <Image
              source={require("../../assets/images/icon.png")}
              style={GameStyles.logo}
              contentFit="contain"
            />
          </View>
          <Text variant="headlineSmall" style={GameStyles.title}>
            欢迎回来
          </Text>
          <View style={{ height: 8 }} />


          <View style={GameStyles.phoneInputContainer}>
            <TouchableOpacity
              onPress={() => setShowCountryModal(true)}
              style={GameStyles.countrySelector}
            >

              <Text style={GameStyles.countryCode}>
                {selectedCountry.code}
              </Text>
              <Text style={GameStyles.dropdownArrow}>▼</Text>
            </TouchableOpacity>
            <TextInput
              mode="outlined"
              label="手机号"
              value={username}
              onChangeText={inputTelHandle}
              style={[GameStyles.input, GameStyles.phoneInput]}
              theme={GameThemeColors.inputTheme}
              autoCapitalize="none"
              keyboardType="phone-pad"
              onBlur={() => setTouched((t) => ({ ...t, username: true }))}
              left={<TextInput.Icon icon="phone" color={GameThemeColors.icon.primary} />}
              right={<TextInput.Icon
                icon={telRegFlag ? "check-circle" : ""}
                color={telRegFlag ? GameThemeColors.icon.primary : "transparent"}
              />}
            />
          </View>
          <HelperText
            type={!telRegFlag ? "error" : "info"}
            visible={touched.username}
            style={GameStyles.helperText}
          >

            {!telRegFlag ? "请输入正确的手机号" : " "}
          </HelperText>

          <TextInput
            mode="outlined"
            label="密码"
            value={password}
            onChangeText={setPassword}
            style={GameStyles.input}
            theme={GameThemeColors.inputTheme}
            secureTextEntry={!showPassword}
            onBlur={() => setTouched((t) => ({ ...t, password: true }))}
            left={<TextInput.Icon icon="lock" color={GameThemeColors.icon.primary} />}
            right={
              <TextInput.Icon
                icon={showPassword ? "eye-off" : "eye"}
                color={GameThemeColors.icon.primary}
                onPress={() => setShowPassword((v) => !v)}
              />
            }
          />
          <HelperText
            type={passwordError ? "error" : "info"}
            visible={touched.password}
            style={GameStyles.helperText}
          >
            {passwordError ? "密码至少 6 位" : " "}
          </HelperText>

          <View style={{ alignItems: "flex-end" }}>
            <TouchableOpacity disabled={submitting}>
              <Text variant="labelLarge" style={{ color: GameThemeColors.primary }}>忘记密码？</Text>
            </TouchableOpacity>
          </View>

          <View style={{ height: 8 }} />

          <Button
            mode="contained"
            onPress={onLogin}
            loading={submitting}
            disabled={submitting || usernameError || passwordError}
            style={[GameStyles.primaryButton, (!telRegFlag || passwordError) && GameStyles.disabledButton]}
            contentStyle={GameStyles.buttonContent}
            labelStyle={(!telRegFlag || passwordError) ? GameStyles.disabledButtonLabel : GameStyles.buttonLabel}
            theme={GameThemeColors.buttonTheme}
          >
            登录
          </Button>

          <View style={{ height: 22 }} />

         
          <Link href="/authInfo/register" asChild>
            <Text style={GameStyles.linkText}>
              没有账号？<Text style={GameStyles.linkTextAccent}>去注册</Text>
            </Text>
          </Link>
          </Card.Content>
        </View>
      </View>
      <Portal>
        <CountryModal
          visible={showCountryModal}
          onDismiss={() => setShowCountryModal(false)}
          countries={countries}
          selectedCountry={selectedCountry}
          onSelectCountry={setSelectedCountry}
        />
      </Portal>

      {/* Snackbar 提示 */}
      <Snackbar
        visible={snackbarVisible}
        onDismiss={() => setSnackbarVisible(false)}
        duration={3000}
        style={GameStyles.snackbar}
        wrapperStyle={GameStyles.snackbarWrapper}

      >
        <Text style={GameStyles.snackbarText}>{snackbarMessage}

        </Text>
      </Snackbar>
    </LinearGradient>
  );
}
