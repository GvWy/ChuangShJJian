

import React, { useState, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert, KeyboardAvoidingView, Platform, } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome6 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import styles from './styles';

interface LoginFormData {
  phone: string;
  password: string;
}

interface RegisterFormData {
  phone: string;
  verificationCode: string;
  password: string;
}

interface FormErrors {
  phone?: string;
  password?: string;
  verificationCode?: string;
}

const LoginRegisterScreen = () => {
  const router = useRouter();
  
  // Tab状态
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  
  // 表单数据
  const [loginFormData, setLoginFormData] = useState<LoginFormData>({
    phone: '',
    password: '',
  });
  
  const [registerFormData, setRegisterFormData] = useState<RegisterFormData>({
    phone: '',
    verificationCode: '',
    password: '',
  });
  
  // 密码显示状态
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  
  // 错误状态
  const [loginErrors, setLoginErrors] = useState<FormErrors>({});
  const [registerErrors, setRegisterErrors] = useState<FormErrors>({});
  
  // 加载状态
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('正在登录...');
  
  // 验证码倒计时
  const [verificationCountdown, setVerificationCountdown] = useState(0);
  const countdownTimerRef = useRef<number | null>(null);
  
  // Toast状态
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef<number | null>(null);

  // 手机号验证
  const validatePhone = (phone: string): boolean => {
    const phoneRegex = /^1[3-9]\d{9}$/;
    return phoneRegex.test(phone);
  };

  // 显示错误信息
  const showFormError = (
    errors: FormErrors,
    setErrors: React.Dispatch<React.SetStateAction<FormErrors>>,
    field: keyof FormErrors,
    message: string
  ) => {
    setErrors({ ...errors, [field]: message });
  };

  // 隐藏错误信息
  const hideFormError = (
    errors: FormErrors,
    setErrors: React.Dispatch<React.SetStateAction<FormErrors>>,
    field: keyof FormErrors
  ) => {
    const newErrors = { ...errors };
    delete newErrors[field];
    setErrors(newErrors);
  };

  // 显示Toast
  const showToastMessage = (message: string) => {
    setToastMessage(message);
    setShowToast(true);
    
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    
    toastTimerRef.current = setTimeout(() => {
      setShowToast(false);
    }, 3000) as unknown as number;
  };

  // 开始验证码倒计时
  const startVerificationCountdown = () => {
    setVerificationCountdown(60);
    
    if (countdownTimerRef.current) {
      clearInterval(countdownTimerRef.current);
    }
    
    countdownTimerRef.current = setInterval(() => {
      setVerificationCountdown((prev) => {
        if (prev <= 1) {
          if (countdownTimerRef.current) {
            clearInterval(countdownTimerRef.current);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000) as unknown as number;
  };

  // Tab切换
  const handleTabSwitch = (tab: 'login' | 'register') => {
    setActiveTab(tab);
    // 清除错误信息
    setLoginErrors({});
    setRegisterErrors({});
  };

  // 密码显示切换
  const toggleLoginPasswordVisibility = () => {
    setShowLoginPassword(!showLoginPassword);
  };

  const toggleRegisterPasswordVisibility = () => {
    setShowRegisterPassword(!showRegisterPassword);
  };

  // 获取验证码
  const handleGetVerificationCode = () => {
    if (!validatePhone(registerFormData.phone)) {
      showFormError(registerErrors, setRegisterErrors, 'phone', '请输入正确的手机号');
      return;
    }
    
    hideFormError(registerErrors, setRegisterErrors, 'phone');
    
    // 模拟发送验证码
    console.log('发送验证码到手机号：' + registerFormData.phone);
    startVerificationCountdown();
    showToastMessage('验证码已发送');
  };

  // 登录表单提交
  const handleLoginSubmit = () => {
    let hasError = false;
    
    // 验证手机号
    if (!validatePhone(loginFormData.phone)) {
      showFormError(loginErrors, setLoginErrors, 'phone', '请输入正确的手机号');
      hasError = true;
    } else {
      hideFormError(loginErrors, setLoginErrors, 'phone');
    }
    
    // 验证密码
    if (loginFormData.password.length < 6) {
      showFormError(loginErrors, setLoginErrors, 'password', '密码长度至少6位');
      hasError = true;
    } else {
      hideFormError(loginErrors, setLoginErrors, 'password');
    }
    
    if (hasError) {
      return;
    }
    
    // 显示加载状态
    setLoadingMessage('正在登录...');
    setIsLoading(true);
    
    // 模拟登录请求
    setTimeout(() => {
      setIsLoading(false);
      console.log('登录成功，手机号：' + loginFormData.phone);
      showToastMessage('登录成功');
      
      // 跳转到首页
      setTimeout(() => {
        router.replace('/p-home');
      }, 1000);
    }, 2000);
  };

  // 注册表单提交
  const handleRegisterSubmit = () => {
    let hasError = false;
    
    // 验证手机号
    if (!validatePhone(registerFormData.phone)) {
      showFormError(registerErrors, setRegisterErrors, 'phone', '请输入正确的手机号');
      hasError = true;
    } else {
      hideFormError(registerErrors, setRegisterErrors, 'phone');
    }
    
    // 验证验证码
    if (registerFormData.verificationCode.length !== 6) {
      showFormError(registerErrors, setRegisterErrors, 'verificationCode', '请输入6位验证码');
      hasError = true;
    } else {
      hideFormError(registerErrors, setRegisterErrors, 'verificationCode');
    }
    
    // 验证密码
    if (registerFormData.password.length < 6) {
      showFormError(registerErrors, setRegisterErrors, 'password', '密码长度至少6位');
      hasError = true;
    } else {
      hideFormError(registerErrors, setRegisterErrors, 'password');
    }
    
    if (hasError) {
      return;
    }
    
    // 显示加载状态
    setLoadingMessage('正在注册...');
    setIsLoading(true);
    
    // 模拟注册请求
    setTimeout(() => {
      setIsLoading(false);
      console.log('注册成功，手机号：' + registerFormData.phone);
      showToastMessage('注册成功');
      
      // 跳转到首页
      setTimeout(() => {
        router.replace('/p-home');
      }, 1000);
    }, 2000);
  };

  // 第三方登录
  const handleThirdPartyLogin = (platform: string) => {
    console.log(`${platform}登录`);
    setLoadingMessage(`正在跳转${platform}登录...`);
    setIsLoading(true);
    
    setTimeout(() => {
      setIsLoading(false);
      showToastMessage(`${platform}登录成功`);
      setTimeout(() => {
        router.replace('/p-home');
      }, 1000);
    }, 2000);
  };

  // 协议链接处理
  const handleUserAgreementPress = () => {
    router.push('/p-user_agreement');
  };

  const handlePrivacyPolicyPress = () => {
    router.push('/p-privacy_policy');
  };

  // 输入框变化处理
  const handleLoginPhoneChange = (text: string) => {
    setLoginFormData({ ...loginFormData, phone: text });
    if (text && !validatePhone(text)) {
      showFormError(loginErrors, setLoginErrors, 'phone', '请输入正确的手机号');
    } else {
      hideFormError(loginErrors, setLoginErrors, 'phone');
    }
  };

  const handleLoginPasswordChange = (text: string) => {
    setLoginFormData({ ...loginFormData, password: text });
    if (text && text.length < 6) {
      showFormError(loginErrors, setLoginErrors, 'password', '密码长度至少6位');
    } else {
      hideFormError(loginErrors, setLoginErrors, 'password');
    }
  };

  const handleRegisterPhoneChange = (text: string) => {
    setRegisterFormData({ ...registerFormData, phone: text });
    if (text && !validatePhone(text)) {
      showFormError(registerErrors, setRegisterErrors, 'phone', '请输入正确的手机号');
    } else {
      hideFormError(registerErrors, setRegisterErrors, 'phone');
    }
  };

  const handleVerificationCodeChange = (text: string) => {
    setRegisterFormData({ ...registerFormData, verificationCode: text });
    if (text && text.length !== 6) {
      showFormError(registerErrors, setRegisterErrors, 'verificationCode', '请输入6位验证码');
    } else {
      hideFormError(registerErrors, setRegisterErrors, 'verificationCode');
    }
  };

  const handleRegisterPasswordChange = (text: string) => {
    setRegisterFormData({ ...registerFormData, password: text });
    if (text && text.length < 6) {
      showFormError(registerErrors, setRegisterErrors, 'password', '密码长度至少6位');
    } else {
      hideFormError(registerErrors, setRegisterErrors, 'password');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollViewContent}
          keyboardShouldPersistTaps="handled"
        >
          {/* 顶部Logo区域 */}
          <View style={styles.headerContainer}>
            <View style={styles.logoContainer}>
              <FontAwesome6 name="video" size={32} color="#ffffff" />
            </View>
            <Text style={styles.appTitle}>创视剪</Text>
            <Text style={styles.appSubtitle}>让视频创作更简单高效</Text>
          </View>

          {/* Tab切换 */}
          <View style={styles.tabContainer}>
            <View style={styles.tabButtonsContainer}>
              <TouchableOpacity
                style={[
                  styles.tabButton,
                  activeTab === 'login' ? styles.tabButtonActive : styles.tabButtonInactive,
                ]}
                onPress={() => handleTabSwitch('login')}
              >
                <Text
                  style={[
                    styles.tabButtonText,
                    activeTab === 'login' ? styles.tabButtonTextActive : styles.tabButtonTextInactive,
                  ]}
                >
                  登录
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.tabButton,
                  activeTab === 'register' ? styles.tabButtonActive : styles.tabButtonInactive,
                ]}
                onPress={() => handleTabSwitch('register')}
              >
                <Text
                  style={[
                    styles.tabButtonText,
                    activeTab === 'register' ? styles.tabButtonTextActive : styles.tabButtonTextInactive,
                  ]}
                >
                  注册
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* 主要内容区域 */}
          <View style={styles.mainContent}>
            {/* 登录表单 */}
            {activeTab === 'login' && (
              <View style={styles.formContainer}>
                {/* 手机号输入 */}
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>手机号</Text>
                  <View style={styles.inputWrapper}>
                    <TextInput
                      style={[
                        styles.textInput,
                        loginErrors.phone ? styles.textInputError : null,
                      ]}
                      placeholder="请输入手机号"
                      placeholderTextColor="rgba(55, 67, 106, 0.6)"
                      value={loginFormData.phone}
                      onChangeText={handleLoginPhoneChange}
                      keyboardType="phone-pad"
                      maxLength={11}
                    />
                    <FontAwesome6
                      name="phone"
                      size={16}
                      color="rgba(55, 67, 106, 0.6)"
                      style={styles.inputIcon}
                    />
                  </View>
                  {loginErrors.phone && (
                    <Text style={styles.errorText}>{loginErrors.phone}</Text>
                  )}
                </View>

                {/* 密码输入 */}
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>密码</Text>
                  <View style={styles.inputWrapper}>
                    <TextInput
                      style={[
                        styles.textInput,
                        styles.passwordInput,
                        loginErrors.password ? styles.textInputError : null,
                      ]}
                      placeholder="请输入密码"
                      placeholderTextColor="rgba(55, 67, 106, 0.6)"
                      value={loginFormData.password}
                      onChangeText={handleLoginPasswordChange}
                      secureTextEntry={!showLoginPassword}
                    />
                    <TouchableOpacity
                      style={styles.passwordToggleButton}
                      onPress={toggleLoginPasswordVisibility}
                    >
                      <FontAwesome6
                        name={showLoginPassword ? 'eye-slash' : 'eye'}
                        size={16}
                        color="rgba(55, 67, 106, 0.6)"
                      />
                    </TouchableOpacity>
                  </View>
                  {loginErrors.password && (
                    <Text style={styles.errorText}>{loginErrors.password}</Text>
                  )}
                </View>

                {/* 登录按钮 */}
                <TouchableOpacity
                  style={styles.submitButton}
                  onPress={handleLoginSubmit}
                >
                  <Text style={styles.submitButtonText}>登录</Text>
                </TouchableOpacity>
              </View>
            )}

            {/* 注册表单 */}
            {activeTab === 'register' && (
              <View style={styles.formContainer}>
                {/* 手机号输入 */}
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>手机号</Text>
                  <View style={styles.inputWrapper}>
                    <TextInput
                      style={[
                        styles.textInput,
                        registerErrors.phone ? styles.textInputError : null,
                      ]}
                      placeholder="请输入手机号"
                      placeholderTextColor="rgba(55, 67, 106, 0.6)"
                      value={registerFormData.phone}
                      onChangeText={handleRegisterPhoneChange}
                      keyboardType="phone-pad"
                      maxLength={11}
                    />
                    <FontAwesome6
                      name="phone"
                      size={16}
                      color="rgba(55, 67, 106, 0.6)"
                      style={styles.inputIcon}
                    />
                  </View>
                  {registerErrors.phone && (
                    <Text style={styles.errorText}>{registerErrors.phone}</Text>
                  )}
                </View>

                {/* 验证码输入 */}
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>验证码</Text>
                  <View style={styles.verificationInputWrapper}>
                    <TextInput
                      style={[
                        styles.textInput,
                        styles.verificationInput,
                        registerErrors.verificationCode ? styles.textInputError : null,
                      ]}
                      placeholder="请输入验证码"
                      placeholderTextColor="rgba(55, 67, 106, 0.6)"
                      value={registerFormData.verificationCode}
                      onChangeText={handleVerificationCodeChange}
                      keyboardType="number-pad"
                      maxLength={6}
                    />
                    <TouchableOpacity
                      style={[
                        styles.verificationButton,
                        verificationCountdown > 0 ? styles.verificationButtonDisabled : null,
                      ]}
                      onPress={handleGetVerificationCode}
                      disabled={verificationCountdown > 0}
                    >
                      <Text
                        style={[
                          styles.verificationButtonText,
                          verificationCountdown > 0 ? styles.verificationButtonTextDisabled : null,
                        ]}
                      >
                        {verificationCountdown > 0 ? `${verificationCountdown}秒后重试` : '获取验证码'}
                      </Text>
                    </TouchableOpacity>
                  </View>
                  {registerErrors.verificationCode && (
                    <Text style={styles.errorText}>{registerErrors.verificationCode}</Text>
                  )}
                </View>

                {/* 密码输入 */}
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>密码</Text>
                  <View style={styles.inputWrapper}>
                    <TextInput
                      style={[
                        styles.textInput,
                        styles.passwordInput,
                        registerErrors.password ? styles.textInputError : null,
                      ]}
                      placeholder="请设置密码（至少6位）"
                      placeholderTextColor="rgba(55, 67, 106, 0.6)"
                      value={registerFormData.password}
                      onChangeText={handleRegisterPasswordChange}
                      secureTextEntry={!showRegisterPassword}
                    />
                    <TouchableOpacity
                      style={styles.passwordToggleButton}
                      onPress={toggleRegisterPasswordVisibility}
                    >
                      <FontAwesome6
                        name={showRegisterPassword ? 'eye-slash' : 'eye'}
                        size={16}
                        color="rgba(55, 67, 106, 0.6)"
                      />
                    </TouchableOpacity>
                  </View>
                  {registerErrors.password && (
                    <Text style={styles.errorText}>{registerErrors.password}</Text>
                  )}
                </View>

                {/* 注册按钮 */}
                <TouchableOpacity
                  style={styles.submitButton}
                  onPress={handleRegisterSubmit}
                >
                  <Text style={styles.submitButtonText}>注册</Text>
                </TouchableOpacity>
              </View>
            )}

            {/* 分割线 */}
            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>或</Text>
              <View style={styles.dividerLine} />
            </View>

            {/* 第三方登录 */}
            <View style={styles.thirdPartyLoginContainer}>
              <View style={styles.thirdPartyButtonsContainer}>
                {/* 微信登录 */}
                <TouchableOpacity
                  style={styles.thirdPartyButton}
                  onPress={() => handleThirdPartyLogin('微信')}
                >
                  <View style={[styles.thirdPartyIconContainer, styles.wechatIconContainer]}>
                    <FontAwesome6 name="weixin" size={20} color="#ffffff" />
                  </View>
                  <Text style={styles.thirdPartyButtonText}>微信</Text>
                </TouchableOpacity>

                {/* QQ登录 */}
                <TouchableOpacity
                  style={styles.thirdPartyButton}
                  onPress={() => handleThirdPartyLogin('QQ')}
                >
                  <View style={[styles.thirdPartyIconContainer, styles.qqIconContainer]}>
                    <FontAwesome6 name="qq" size={20} color="#ffffff" />
                  </View>
                  <Text style={styles.thirdPartyButtonText}>QQ</Text>
                </TouchableOpacity>

                {/* 抖音登录 */}
                <TouchableOpacity
                  style={styles.thirdPartyButton}
                  onPress={() => handleThirdPartyLogin('抖音')}
                >
                  <View style={[styles.thirdPartyIconContainer, styles.douyinIconContainer]}>
                    <FontAwesome6 name="tiktok" size={20} color="#ffffff" />
                  </View>
                  <Text style={styles.thirdPartyButtonText}>抖音</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* 协议条款 */}
            <View style={styles.agreementSection}>
              <Text style={styles.agreementText}>
                登录即表示同意
                <Text style={styles.agreementLink} onPress={handleUserAgreementPress}>
                  《用户协议》
                </Text>
                和
                <Text style={styles.agreementLink} onPress={handlePrivacyPolicyPress}>
                  《隐私政策》
                </Text>
              </Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* 加载提示 */}
      {isLoading && (
        <View style={styles.loadingOverlay}>
          <View style={styles.loadingContainer}>
            <View style={styles.loadingSpinner} />
            <Text style={styles.loadingText}>{loadingMessage}</Text>
          </View>
        </View>
      )}

      {/* Toast提示 */}
      {showToast && (
        <View style={styles.toastOverlay}>
          <View style={styles.toastContainer}>
            <Text style={styles.toastText}>{toastMessage}</Text>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
};

export default LoginRegisterScreen;

