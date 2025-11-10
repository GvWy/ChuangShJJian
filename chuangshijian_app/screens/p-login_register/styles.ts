

import { StyleSheet, Platform } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollViewContent: {
    flexGrow: 1,
    paddingBottom: 32,
  },
  
  // 顶部Logo区域
  headerContainer: {
    alignItems: 'center',
    paddingTop: 64,
    paddingBottom: 32,
  },
  logoContainer: {
    width: 80,
    height: 80,
    backgroundColor: 'rgba(8, 13, 30, 0.9)',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  appTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'rgba(8, 13, 30, 0.9)',
    marginBottom: 8,
  },
  appSubtitle: {
    fontSize: 16,
    color: 'rgba(55, 67, 106, 0.6)',
  },
  
  // Tab切换
  tabContainer: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  tabButtonsContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(248, 250, 252, 0.8)',
    borderRadius: 12,
    padding: 4,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
  },
  tabButtonActive: {
    backgroundColor: '#ffffff',
    borderBottomWidth: 2,
    borderBottomColor: 'rgba(8, 13, 30, 0.9)',
  },
  tabButtonInactive: {
    backgroundColor: 'transparent',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabButtonText: {
    fontSize: 16,
    fontWeight: '500',
  },
  tabButtonTextActive: {
    color: 'rgba(8, 13, 30, 0.9)',
  },
  tabButtonTextInactive: {
    color: 'rgba(55, 67, 106, 0.6)',
  },
  
  // 主要内容区域
  mainContent: {
    paddingHorizontal: 24,
  },
  formContainer: {
    marginBottom: 32,
  },
  
  // 输入框组
  inputGroup: {
    marginBottom: 24,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: 'rgba(8, 13, 30, 0.9)',
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    height: 56,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
      },
      android: {
        elevation: 1,
      },
    }),
  },
  textInput: {
    flex: 1,
    paddingHorizontal: 16,
    fontSize: 16,
    color: 'rgba(8, 13, 30, 0.9)',
    height: '100%',
  },
  passwordInput: {
    paddingRight: 48,
  },
  textInputError: {
    borderColor: '#ef4444',
    ...Platform.select({
      ios: {
        shadowColor: '#ef4444',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  inputIcon: {
    marginRight: 16,
  },
  passwordToggleButton: {
    paddingHorizontal: 16,
  },
  
  // 验证码输入
  verificationInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  verificationInput: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    height: 56,
    paddingHorizontal: 16,
    fontSize: 16,
    color: 'rgba(8, 13, 30, 0.9)',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
      },
      android: {
        elevation: 1,
      },
    }),
  },
  verificationButton: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    backgroundColor: 'rgba(248, 250, 252, 0.8)',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    minWidth: 120,
    alignItems: 'center',
    justifyContent: 'center',
  },
  verificationButtonDisabled: {
    opacity: 0.5,
  },
  verificationButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: 'rgba(8, 13, 30, 0.9)',
  },
  verificationButtonTextDisabled: {
    color: 'rgba(55, 67, 106, 0.4)',
  },
  
  // 错误信息
  errorText: {
    fontSize: 12,
    color: '#ef4444',
    marginTop: 4,
  },
  
  // 提交按钮
  submitButton: {
    backgroundColor: 'rgba(8, 13, 30, 0.9)',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    ...Platform.select({
      ios: {
        shadowColor: 'rgba(8, 13, 30, 0.3)',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 1,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },
  
  // 分割线
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 32,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#d1d5db',
  },
  dividerText: {
    fontSize: 14,
    color: 'rgba(55, 67, 106, 0.6)',
    paddingHorizontal: 16,
  },
  
  // 第三方登录
  thirdPartyLoginContainer: {
    marginBottom: 32,
  },
  thirdPartyButtonsContainer: {
    flexDirection: 'row',
    gap: 16,
  },
  thirdPartyButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 24,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 4,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  thirdPartyIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  wechatIconContainer: {
    backgroundColor: '#10b981',
  },
  qqIconContainer: {
    backgroundColor: '#3b82f6',
  },
  douyinIconContainer: {
    backgroundColor: '#000000',
  },
  thirdPartyButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: 'rgba(8, 13, 30, 0.9)',
  },
  
  // 协议条款
  agreementSection: {
    alignItems: 'center',
    paddingBottom: 32,
  },
  agreementText: {
    fontSize: 12,
    color: 'rgba(55, 67, 106, 0.6)',
    textAlign: 'center',
    lineHeight: 18,
  },
  agreementLink: {
    color: 'rgba(8, 13, 30, 0.9)',
    textDecorationLine: 'underline',
  },
  
  // 加载提示
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },
  loadingContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    minWidth: 200,
  },
  loadingSpinner: {
    width: 48,
    height: 48,
    borderWidth: 4,
    borderColor: '#e2e8f0',
    borderTopColor: 'rgba(8, 13, 30, 0.9)',
    borderRadius: 24,
    marginBottom: 16,
  },
  loadingText: {
    fontSize: 16,
    fontWeight: '500',
    color: 'rgba(8, 13, 30, 0.9)',
  },
  
  // Toast提示
  toastOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },
  toastContainer: {
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    borderRadius: 12,
    paddingHorizontal: 24,
    paddingVertical: 12,
    maxWidth: '80%',
  },
  toastText: {
    fontSize: 14,
    color: '#ffffff',
    textAlign: 'center',
  },
});

