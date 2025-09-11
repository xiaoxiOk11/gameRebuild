import { countryApi, joinRegister } from '@/api/home';
import CountryModal from '@/components/CountryModal';
import { GameStyles } from '@/constants/GameStyles';
import { GameThemeColors } from '@/constants/ThemeColors';
import useUserStore from '@/store/useSotre';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Link, router } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Button, Card, HelperText, Portal, Snackbar, Text, TextInput } from 'react-native-paper';

export default function RegisterScreen() {
    const { setToken, setUserInfo, selectedCountry, setSelectedCountry } = useUserStore();

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [password2, setPassword2] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showPassword2, setShowPassword2] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [otpCode, setOtpCode] = useState('')
    const [snackbarVisible, setSnackbarVisible] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState('');
    const [inviteCode, setInviteCode] = useState('')
    const [showCountryModal, setShowCountryModal] = useState(false);
    const [touched, setTouched] = useState<{ username: boolean; password: boolean; otpCode: boolean; inviteCode: boolean; password2: boolean; }>({
        username: false,
        password: false,
        otpCode: false,
        inviteCode: false,
        password2: false,
    });
    // 国家相关状态
    const [countries, setCountries] = useState<any[]>([]);


    // 注册 事件
    const onRegisterHandle = async () => {
        setSubmitting(true);
        // 注册逻辑
        const data = {
            country_code: selectedCountry.code,
            invite_code: inviteCode,
            password: password,
            password2: password2,
            phone: username,
            sms_code: otpCode,
        }
        joinRegister(data).then((res: any) => {
            changeSnackbarVisible(true, "注册成功！")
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

    useEffect(() => {

        countryApi().then((res: any) => {
            // 将国家数据保存到本地状态
            if (res && Array.isArray(res)) {
                setCountries(res);
                // 默认选择第一个国家
                if (!selectedCountry || !res.find((item: any) => item.id === selectedCountry.id)) {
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
    const optCodeError = touched.otpCode && otpCode.length < 4;
    const inviteCodeError = touched.inviteCode && inviteCode.length < 1;
    const password2Error = touched.password2 && password2 !== password;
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

    const [sendOtpFlag, setSendOtpFlag] = useState(false)
    let [sendOtpTime, setSendOtpTime] = useState(10)
    const intervalRef = useRef<number | null>(null)
    const sendOtpHandle = () => {
        if (sendOtpFlag) {
            changeSnackbarVisible(true, "请勿重复发送验证码")
            return
        }

        // 发送验证码
        // 使用函数式更新，确保拿到最新状态
        setSendOtpFlag(true)
        intervalRef.current = setInterval(() => {
            setSendOtpTime((prevTime) => {
                if (prevTime <= 1) {
                    // 倒计时结束
                    setSendOtpFlag(false)
                    if (intervalRef.current) {
                        clearInterval(intervalRef.current)
                        intervalRef.current = null
                    }
                    return 10
                }
                return prevTime - 1
            })
        }, 1000)

        // 60秒后兜底清除定时器（可选，函数式更新已处理，这里更安全）
        setTimeout(() => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current)
                intervalRef.current = null
            }
        }, 60000)
    }
    // 💡 组件卸载时清理定时器（重要！避免内存泄漏）
    useEffect(() => {
        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current)
            }
        }
    }, [])
    // 提示
    const changeSnackbarVisible = (type: boolean, message: string) => {
        setSnackbarMessage(message);
        setSnackbarVisible(type);
    };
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
                        注册账号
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
                    <View style={GameStyles.phoneInputContainer}>

                        <TextInput
                            mode="outlined"
                            label="验证码"
                            value={otpCode}
                            onChangeText={(e) => setOtpCode(e)}
                            style={[GameStyles.input, GameStyles.phoneInput]}
                                theme={GameThemeColors.inputTheme}
                            autoCapitalize="none"
                            keyboardType="phone-pad"
                            onBlur={() => setTouched((t) => ({ ...t, otpCode: true }))}
                            left={<TextInput.Icon icon="message-alert" color={GameThemeColors.icon.primary} />}
                        />
                        <TouchableOpacity
                            style={[GameStyles.otpButtonContainer, GameStyles.otpCodeStyle]}
                            onPress={sendOtpHandle}
                        >
                            <View style={[GameStyles.otpButton, sendOtpFlag && GameStyles.otpButtonDisabled]}>
                                <Text style={[GameStyles.otpButtonText, sendOtpFlag && GameStyles.otpButtonTextDisabled]}>
                                    {sendOtpFlag ? `${sendOtpTime}s` : 'OTP'}
                                </Text>
                            </View>
                        </TouchableOpacity>
                    </View>
                    <HelperText
                        type={optCodeError ? "error" : "info"}
                        visible={touched.otpCode}
                        style={GameStyles.helperText}
                    >
                        {optCodeError ? "请输入正确的短信验证码" : " "}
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
                    <TextInput
                        mode="outlined"
                        label="确认密码"
                        value={password2}
                        onChangeText={setPassword2}
                        style={GameStyles.input}
                        theme={GameThemeColors.inputTheme}
                        secureTextEntry={!showPassword2}
                        onBlur={() => setTouched((t) => ({ ...t, password2: true }))}
                        left={<TextInput.Icon icon="lock-check" color={GameThemeColors.icon.primary} />}
                        right={
                            <TextInput.Icon
                                icon={showPassword2 ? "eye-off" : "eye"}
                                color={GameThemeColors.icon.primary}
                                onPress={() => setShowPassword2((v) => !v)}
                            />
                        }
                    />
                    <HelperText
                        type={password2Error ? "error" : "info"}
                        visible={touched.password2}
                        style={GameStyles.helperText}
                    >
                        {password2Error ? "两次密码不一致" : " "}
                    </HelperText>
                    <TextInput
                        mode="outlined"
                        label="邀请码"
                        value={inviteCode}
                        onChangeText={setInviteCode}
                        style={GameStyles.input}
                        theme={GameThemeColors.inputTheme}
                        onBlur={() => setTouched((t) => ({ ...t, inviteCode: true }))}
                        left={<TextInput.Icon icon="gift" color={GameThemeColors.icon.primary} />}
                    />
                    <HelperText
                        type={inviteCodeError ? "error" : "info"}
                        visible={touched.inviteCode}
                        style={GameStyles.helperText}
                    >
                        {inviteCodeError ? "请输入邀请码" : " "}
                    </HelperText>


                    <View style={{ height: 8 }} />

                    <Button
                        mode="contained"
                        onPress={onRegisterHandle}
                        loading={submitting}
                        disabled={submitting || usernameError || passwordError}
                        style={[GameStyles.primaryButton, (!telRegFlag || passwordError) && GameStyles.disabledButton]}
                        contentStyle={GameStyles.buttonContent}
                        labelStyle={(!telRegFlag || passwordError) ? GameStyles.disabledButtonLabel : GameStyles.buttonLabel}
                        theme={GameThemeColors.buttonTheme}
                    >
                        立即注册
                    </Button>

                    <View style={{ height: 22 }} />

                    <Link href="/authInfo/login" asChild>
                        <Text style={GameStyles.linkText}>
                            已有账号？<Text style={GameStyles.linkTextAccent}>去登录</Text>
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
            </Portal>
        </LinearGradient>
    );
}

// 所有样式已移至 GameStyles 公共样式文件