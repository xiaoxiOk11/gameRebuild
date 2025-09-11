import { countryApi, joinRegister } from '@/api/home';
import useUserStore from '@/store/useSotre';
import { Image } from 'expo-image';
import { Link, router } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { FlatList, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Button, Card, Dialog, HelperText, List, Portal, Snackbar, Text, TextInput } from 'react-native-paper';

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
        <View
            style={[styles.container]}
        >
            <View style={styles.blobOne} />
            <View style={styles.blobTwo} />
            <Card style={styles.card} mode="outlined">
                <Card.Content>
                    <View style={{ alignItems: "center", marginBottom: 8 }}>
                        <Image
                            source={require("../../assets/images/icon.png")}
                            style={styles.logo}
                            contentFit="contain"
                        />
                    </View>
                    <Text variant="headlineSmall" style={styles.title}>
                        注册账号
                    </Text>
                    <View style={{ height: 8 }} />


                    <View style={styles.phoneInputContainer}>
                        <TouchableOpacity
                            onPress={() => setShowCountryModal(true)}
                            style={styles.countrySelector}
                        >

                            <Text style={styles.countryCode}>
                                {selectedCountry.code}
                            </Text>
                            <Text style={styles.dropdownArrow}>▼</Text>
                        </TouchableOpacity>
                        <TextInput
                            mode="outlined"
                            label="手机号"
                            value={username}
                            onChangeText={inputTelHandle}
                            style={[styles.input, styles.phoneInput]}
                            theme={{ roundness: 14 }}
                            autoCapitalize="none"
                            keyboardType="phone-pad"

                            onBlur={() => setTouched((t) => ({ ...t, username: true }))}
                            left={<TextInput.Icon icon="phone" />}
                            right={<TextInput.Icon
                                icon={telRegFlag ? "check" : ""}
                            />}
                        />
                    </View>
                    <HelperText
                        type={!telRegFlag ? "error" : "info"}
                        visible={touched.username}
                    >

                        {!telRegFlag ? "请输入正确的手机号" : " "}
                    </HelperText>
                    <View style={styles.phoneInputContainer}>

                        <TextInput
                            mode="outlined"
                            label="验证码"
                            value={otpCode}
                            onChangeText={(e) => setOtpCode(e)}
                            style={[styles.input, styles.phoneInput]}
                            theme={{ roundness: 14 }}
                            autoCapitalize="none"
                            keyboardType="phone-pad"
                            onBlur={() => setTouched((t) => ({ ...t, otpCode: true }))}
                            left={<TextInput.Icon icon="message-alert" />}

                        />
                        <TouchableOpacity
                            style={[styles.countrySelector, , styles.otpCodeStyle]}
                        >
                            <Button style={styles.sendOtpBtn} onPress={sendOtpHandle}>
                                {sendOtpFlag ? `${sendOtpTime}s` : 'OTP'}
                            </Button>
                        </TouchableOpacity>
                    </View>
                    <HelperText
                        type={optCodeError ? "error" : "info"}
                        visible={touched.otpCode}
                    >
                        {optCodeError ? "请输入正确的短信验证码" : " "}
                    </HelperText>
                    <TextInput
                        mode="outlined"
                        label="密码"
                        value={password}
                        onChangeText={setPassword}
                        style={styles.input}
                        theme={{ roundness: 14 }}
                        secureTextEntry={!showPassword}
                        onBlur={() => setTouched((t) => ({ ...t, password: true }))}
                        left={<TextInput.Icon icon="lock" />}
                        right={
                            <TextInput.Icon
                                icon={showPassword ? "eye-off" : "eye"}
                                onPress={() => setShowPassword((v) => !v)}
                            />
                        }
                    />
                    <HelperText
                        type={passwordError ? "error" : "info"}
                        visible={touched.password}
                    >
                        {passwordError ? "密码至少 6 位" : " "}
                    </HelperText>
                    <TextInput
                        mode="outlined"
                        label="确认密码"
                        value={password2}
                        onChangeText={setPassword2}
                        style={styles.input}
                        theme={{ roundness: 14 }}
                        secureTextEntry={!showPassword2}
                        onBlur={() => setTouched((t) => ({ ...t, password2: true }))}
                        left={<TextInput.Icon icon="lock" />}
                        right={
                            <TextInput.Icon
                                icon={showPassword2 ? "eye-off" : "eye"}
                                onPress={() => setShowPassword2((v) => !v)}
                            />
                        }
                    />
                    <HelperText
                        type={password2Error ? "error" : "info"}
                        visible={touched.password2}
                    >
                        {password2Error ? "两次密码不一致" : " "}
                    </HelperText>
                    <TextInput
                        mode="outlined"
                        label="邀请码"
                        value={inviteCode}
                        onChangeText={setInviteCode}
                        style={styles.input}
                        theme={{ roundness: 14 }}
                        onBlur={() => setTouched((t) => ({ ...t, inviteCode: true }))}
                        left={
                            <TextInput.Icon
                                icon={require("../../assets/icon/inviteCode.png")}
                                onPress={() => setShowPassword((v) => !v)}
                            />
                        }
                    />
                    <HelperText
                        type={inviteCodeError ? "error" : "info"}
                        visible={touched.inviteCode}
                    >
                        {inviteCodeError ? "请输入邀请码" : " "}
                    </HelperText>


                    <View style={{ height: 8 }} />

                    <Button
                        mode="contained"
                        onPress={onRegisterHandle}
                        loading={submitting}
                        disabled={submitting || usernameError || passwordError}
                        style={[styles.primaryButton, (!telRegFlag || passwordError) && styles.disabledButton]}
                        contentStyle={{ height: 48 }}
                    >
                        立即注册
                    </Button>

                    <View style={{ height: 12 }} />

                    <Link href="/authInfo/login" asChild>
                        <Text style={{ textAlign: 'center' }}>
                            已有账号？<Text style={{ color: '#7c3aed' }}>去登录</Text>
                        </Text>
                    </Link>
                </Card.Content>
            </Card>

            <Portal>
                <Dialog visible={showCountryModal} onDismiss={() => setShowCountryModal(false)}>
                    <Dialog.Title>选择国家/地区</Dialog.Title>
                    <Dialog.ScrollArea style={{ maxHeight: 400 }}>
                        <FlatList
                            data={countries}
                            keyExtractor={(item) => item.id.toString()}
                            renderItem={({ item }) => (
                                <List.Item
                                    title={` ${item.name}`}
                                    description={item.code}
                                    onPress={() => handleCountrySelect(item)}
                                    right={() => selectedCountry.id === item.id ? <List.Icon icon="check" /> : null}
                                />
                            )}
                        />
                    </Dialog.ScrollArea>
                    <Dialog.Actions>
                        <Button onPress={() => setShowCountryModal(false)}>取消</Button>
                    </Dialog.Actions>
                </Dialog>
                {/* Snackbar 提示 */}
                <Snackbar
                    visible={snackbarVisible}
                    onDismiss={() => setSnackbarVisible(false)}
                    duration={3000}
                    style={styles.snackbar}
                    wrapperStyle={styles.snackbarWrapper}

                >
                    <Text style={styles.snackbarText}>{snackbarMessage}

                    </Text>
                </Snackbar>
            </Portal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        justifyContent: 'center',
        overflow: 'hidden',
    },
    blobOne: {
        position: 'absolute',
        width: 200,
        height: 200,
        borderRadius: 100,
        backgroundColor: '#7c3aed',
        opacity: 0.2,
        top: -40,
        right: -40,
    },
    textCenter: {
        textAlign: 'center'
    },
    blobTwo: {
        position: 'absolute',
        width: 220,
        height: 220,
        borderRadius: 110,
        backgroundColor: '#22d3ee',
        opacity: 0.18,
        bottom: -40,
        left: -40,
    },
    card: {
        marginHorizontal: 16,
        borderRadius: 20,
        overflow: 'hidden',
        // 使用outlined模式，避免shadow警告
        borderWidth: 1,
        borderColor: 'rgba(0, 0, 0, 0.1)',
    },
    logo: {
        width: 56,
        height: 56,
        borderRadius: 12,
        marginBottom: 4,
    },
    title: {
        marginBottom: 6,
        textAlign: 'center',
    },
    subtitle: {
        marginBottom: 8,
        textAlign: 'center',
    },
    input: {
        marginBottom: 8,
    },
    phoneInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        // marginBottom: 8,
    },
    countrySelector: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingVertical: 8,
        backgroundColor: '#f5f5f5',
        borderRadius: 14,
        marginRight: 8,
        borderWidth: 1,
        borderColor: '#e0e0e0',
        height: 50
    },

    countryCode: {
        fontSize: 14,
        fontWeight: '500',
        color: '#333',
    },
    otpCodeStyle: {
        marginLeft: 8,
        marginRight: 0,
        maxWidth: 70,
        paddingHorizontal: 0
    },
    sendOtpBtn: {
        textAlign: 'center',
        flex: 1
    },
    dropdownArrow: {
        fontSize: 12,
        color: '#999',
        marginLeft: 4,
    },
    phoneInput: {
        flex: 1,
    },
    primaryButton: {
        borderRadius: 14,
        backgroundColor: '#7c3aed',
        color: '#fff'
    },
    disabledButton: {
        backgroundColor: '#ccc',
        color: '#000'
    },
    dividerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 8,
    },
    divider: {
        flex: 1,
        height: 1,
    },

    snackbar: {
        backgroundColor: '#333',
        borderRadius: 8,
        marginHorizontal: 16,
        alignSelf: 'center',
        minWidth: 200,
        maxWidth: '80%',
    },
    snackbarText: {
        textAlign: 'center',
        color: '#fff',
        fontSize: 14,
        paddingVertical: 8,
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