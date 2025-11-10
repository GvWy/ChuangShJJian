

import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { FontAwesome6 } from '@expo/vector-icons';
import styles from './styles';
import SettingItem from './components/SettingItem';
import ConfirmModal from './components/ConfirmModal';
import Toast from './components/Toast';

const SettingsScreen = () => {
  const router = useRouter();
  const [isClearCacheModalVisible, setIsClearCacheModalVisible] = useState(false);
  const [isLogoutModalVisible, setIsLogoutModalVisible] = useState(false);
  const [cacheSize, setCacheSize] = useState('128.5 MB');
  const [toastMessage, setToastMessage] = useState('');
  const [isToastVisible, setIsToastVisible] = useState(false);

  const handleBackPress = () => {
    if (router.canGoBack()) {
      router.back();
    }
  };

  const handleClearCachePress = () => {
    setIsClearCacheModalVisible(true);
  };

  const handleClearCacheConfirm = () => {
    setIsClearCacheModalVisible(false);
    setTimeout(() => {
      setCacheSize('0 MB');
      showToast('缓存已清除');
    }, 500);
  };

  const handleAboutUsPress = () => {
    router.push('/p-about_us');
  };

  const handlePrivacyPolicyPress = () => {
    router.push('/p-privacy_policy');
  };

  const handleUserAgreementPress = () => {
    router.push('/p-user_agreement');
  };

  const handleLogoutPress = () => {
    setIsLogoutModalVisible(true);
  };

  const handleLogoutConfirm = () => {
    setIsLogoutModalVisible(false);
    showToast('已退出登录');
    setTimeout(() => {
      router.replace('/p-login_register');
    }, 1000);
  };

  const showToast = (message: string) => {
    setToastMessage(message);
    setIsToastVisible(true);
    setTimeout(() => {
      setIsToastVisible(false);
    }, 2000);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* 顶部导航 */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
          <FontAwesome6 name="arrow-left" size={14} color="rgba(55, 67, 106, 0.6)" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>设置</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* 应用信息 */}
        <View style={styles.appInfoSection}>
          <View style={styles.appInfoCard}>
            <View style={styles.appInfoContent}>
              <View style={styles.appLogo}>
                <FontAwesome6 name="video" size={24} color="#ffffff" />
              </View>
              <View style={styles.appDetails}>
                <Text style={styles.appName}>创视剪</Text>
                <Text style={styles.appVersion}>版本 1.0.0</Text>
                <Text style={styles.appDescription}>智能视频创作助手</Text>
              </View>
            </View>
          </View>
        </View>

        {/* 系统设置 */}
        <View style={styles.settingsSection}>
          <View style={styles.settingsGroup}>
            <Text style={styles.groupTitle}>系统设置</Text>
            <SettingItem
              icon="broom"
              iconColor="#ea580c"
              iconBgColors={['#fed7aa', '#fdba74']}
              title="清除缓存"
              subtitle={`缓存大小：${cacheSize}`}
              onPress={handleClearCachePress}
              showBorder={false}
            />
          </View>

          {/* 关于应用 */}
          <View style={styles.settingsGroup}>
            <Text style={styles.groupTitle}>关于应用</Text>
            <SettingItem
              icon="info-circle"
              iconColor="#2563eb"
              iconBgColors={['#dbeafe', '#bfdbfe']}
              title="关于我们"
              subtitle="了解创视剪团队"
              onPress={handleAboutUsPress}
            />
            <SettingItem
              icon="shield-halved"
              iconColor="#059669"
              iconBgColors={['#d1fae5', '#a7f3d0']}
              title="隐私政策"
              subtitle="了解数据保护政策"
              onPress={handlePrivacyPolicyPress}
            />
            <SettingItem
              icon="file-contract"
              iconColor="#7c3aed"
              iconBgColors={['#ede9fe', '#ddd6fe']}
              title="用户协议"
              subtitle="查看服务条款"
              onPress={handleUserAgreementPress}
              showBorder={false}
            />
          </View>

          {/* 账户设置 */}
          <View style={styles.settingsGroup}>
            <Text style={styles.groupTitle}>账户设置</Text>
            <SettingItem
              icon="right-from-bracket"
              iconColor="#dc2626"
              iconBgColors={['#fecaca', '#fca5a5']}
              title="退出登录"
              subtitle="退出当前账户"
              titleColor="#dc2626"
              onPress={handleLogoutPress}
              showBorder={false}
            />
          </View>
        </View>
      </ScrollView>

      {/* 清除缓存确认弹窗 */}
      <ConfirmModal
        visible={isClearCacheModalVisible}
        icon="broom"
        iconColor="#ea580c"
        iconBgColors={['#fed7aa', '#fdba74']}
        title="清除缓存"
        message="确定要清除所有缓存数据吗？这将释放 128.5 MB 存储空间。"
        confirmText="清除"
        confirmColor="#ea580c"
        onConfirm={handleClearCacheConfirm}
        onCancel={() => setIsClearCacheModalVisible(false)}
        onClose={() => setIsClearCacheModalVisible(false)}
      />

      {/* 退出登录确认弹窗 */}
      <ConfirmModal
        visible={isLogoutModalVisible}
        icon="right-from-bracket"
        iconColor="#dc2626"
        iconBgColors={['#fecaca', '#fca5a5']}
        title="退出登录"
        message="确定要退出当前账户吗？"
        confirmText="退出"
        confirmColor="#dc2626"
        onConfirm={handleLogoutConfirm}
        onCancel={() => setIsLogoutModalVisible(false)}
        onClose={() => setIsLogoutModalVisible(false)}
      />

      {/* Toast提示 */}
      <Toast
        visible={isToastVisible}
        message={toastMessage}
      />
    </SafeAreaView>
  );
};

export default SettingsScreen;

