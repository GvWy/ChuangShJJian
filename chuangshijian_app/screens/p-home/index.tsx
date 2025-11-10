

import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Modal, ActivityIndicator, } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { FontAwesome5, FontAwesome6 } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import styles from './styles';

const HomeScreen = () => {
  const router = useRouter();
  const [isLoadingVisible, setIsLoadingVisible] = useState(false);

  const showLoading = () => {
    setIsLoadingVisible(true);
  };

  const hideLoading = () => {
    setIsLoadingVisible(false);
  };

  const handleStartCreatePress = () => {
    showLoading();
    setTimeout(() => {
      hideLoading();
      router.push('/p-video_extract');
    }, 500);
  };

  const handleExtractVideoPress = () => {
    showLoading();
    setTimeout(() => {
      hideLoading();
      router.push('/p-video_extract');
    }, 500);
  };

  const handleUserAvatarPress = () => {
    showLoading();
    setTimeout(() => {
      hideLoading();
      router.push('/p-user_profile');
    }, 500);
  };

  const handleSettingsPress = () => {
    showLoading();
    setTimeout(() => {
      hideLoading();
      router.push('/p-settings');
    }, 500);
  };

  const handleViewAllWorksPress = () => {
    showLoading();
    setTimeout(() => {
      hideLoading();
      router.push('/p-project_manage');
    }, 500);
  };

  const handleWorkEditPress = () => {
    showLoading();
    setTimeout(() => {
      hideLoading();
      router.push('/p-editor?projectId=proj1');
    }, 500);
  };

  const handleWorkPlayPress = () => {
    console.log('播放视频功能需要调用第三方接口实现');
  };

  const handleFeatureTrendPress = () => {
    console.log('查看爆款分析功能详情');
  };

  const handleFeatureEditorPress = () => {
    console.log('查看智能剪辑功能详情');
  };

  const handleFeatureCopywriterPress = () => {
    console.log('查看文案助手功能详情');
  };

  const handleFeaturePlatformPress = () => {
    console.log('查看多平台支持详情');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* 加载遮罩 */}
      <Modal
        visible={isLoadingVisible}
        transparent={true}
        animationType="fade"
      >
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="rgba(8, 13, 30, 0.9)" />
        </View>
      </Modal>

      {/* 顶部导航 */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          {/* Logo区域 */}
          <View style={styles.logoSection}>
            <View style={styles.appLogo}>
              <FontAwesome6 name="video" size={18} color="#ffffff" />
            </View>
            <Text style={styles.appTitle}>创视剪</Text>
          </View>
          
          {/* 右侧操作区 */}
          <View style={styles.headerActions}>
            {/* 用户头像 */}
            <TouchableOpacity 
              style={styles.userAvatarButton}
              onPress={handleUserAvatarPress}
              activeOpacity={0.7}
            >
              <FontAwesome6 name="user" size={14} color="rgba(55, 67, 106, 0.6)" />
            </TouchableOpacity>
            
            {/* 设置按钮 */}
            <TouchableOpacity 
              style={styles.settingsButton}
              onPress={handleSettingsPress}
              activeOpacity={0.7}
            >
              <FontAwesome6 name="gear" size={14} color="rgba(55, 67, 106, 0.6)" />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* 主要内容区域 */}
      <ScrollView 
        style={styles.mainContent}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* 欢迎区域 */}
        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeTitle}>开始你的创作之旅</Text>
          <Text style={styles.welcomeSubtitle}>智能分析爆款视频，让创作更简单高效</Text>
        </View>

        {/* 主要操作按钮 */}
        <View style={styles.mainActions}>
          <TouchableOpacity 
            style={styles.startCreateButton}
            onPress={handleStartCreatePress}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={['rgba(8, 13, 30, 0.9)', 'rgba(55, 67, 106, 0.8)']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.gradientButton}
            >
              <FontAwesome5 name="plus-circle" size={20} color="#ffffff" />
              <Text style={styles.startCreateButtonText}>开始创作</Text>
            </LinearGradient>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.extractVideoButton}
            onPress={handleExtractVideoPress}
            activeOpacity={0.7}
          >
            <FontAwesome6 name="link" size={18} color="rgba(8, 13, 30, 0.9)" />
            <Text style={styles.extractVideoButtonText}>提取视频</Text>
          </TouchableOpacity>
        </View>

        {/* 功能特色 */}
        <View style={styles.featuresSection}>
          <Text style={styles.featuresTitle}>核心功能</Text>
          
          <View style={styles.featuresGrid}>
            {/* 爆款分析 */}
            <TouchableOpacity 
              style={styles.featureCard}
              onPress={handleFeatureTrendPress}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={['#3b82f6', '#2563eb']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.featureIcon}
              >
                <FontAwesome6 name="chart-line" size={18} color="#ffffff" />
              </LinearGradient>
              <Text style={styles.featureTitle}>爆款分析</Text>
              <Text style={styles.featureDesc}>智能分析热门视频逻辑</Text>
            </TouchableOpacity>
            
            {/* 智能剪辑 */}
            <TouchableOpacity 
              style={styles.featureCard}
              onPress={handleFeatureEditorPress}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={['#8b5cf6', '#7c3aed']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.featureIcon}
              >
                <FontAwesome6 name="wand-magic-sparkles" size={18} color="#ffffff" />
              </LinearGradient>
              <Text style={styles.featureTitle}>智能剪辑</Text>
              <Text style={styles.featureDesc}>AI一键生成优质视频</Text>
            </TouchableOpacity>
            
            {/* 文案助手 */}
            <TouchableOpacity 
              style={styles.featureCard}
              onPress={handleFeatureCopywriterPress}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={['#10b981', '#059669']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.featureIcon}
              >
                <FontAwesome6 name="pen-fancy" size={18} color="#ffffff" />
              </LinearGradient>
              <Text style={styles.featureTitle}>文案助手</Text>
              <Text style={styles.featureDesc}>AI生成标题和文案</Text>
            </TouchableOpacity>
            
            {/* 多平台支持 */}
            <TouchableOpacity 
              style={styles.featureCard}
              onPress={handleFeaturePlatformPress}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={['#f97316', '#ea580c']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.featureIcon}
              >
                <FontAwesome6 name="globe" size={18} color="#ffffff" />
              </LinearGradient>
              <Text style={styles.featureTitle}>多平台</Text>
              <Text style={styles.featureDesc}>支持主流短视频平台</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 最近作品预览 */}
        <View style={styles.recentWorks}>
          <View style={styles.recentWorksHeader}>
            <Text style={styles.recentWorksTitle}>最近作品</Text>
            <TouchableOpacity onPress={handleViewAllWorksPress} activeOpacity={0.7}>
              <Text style={styles.viewAllWorks}>查看全部</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.recentWorksList}>
            {/* 作品项1 */}
            <View style={styles.workItem}>
              <LinearGradient
                colors={['#ec4899', '#8b5cf6']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.workThumbnail}
              >
                <FontAwesome6 name="play" size={12} color="#ffffff" />
              </LinearGradient>
              <View style={styles.workInfo}>
                <Text style={styles.workTitle}>美食探店视频</Text>
                <Text style={styles.workStatus}>草稿 • 2小时前</Text>
              </View>
              <TouchableOpacity 
                style={styles.workActionButton}
                onPress={handleWorkEditPress}
                activeOpacity={0.7}
              >
                <FontAwesome6 name="pen" size={10} color="rgba(55, 67, 106, 0.6)" />
              </TouchableOpacity>
            </View>
            
            {/* 作品项2 */}
            <View style={styles.workItem}>
              <LinearGradient
                colors={['#3b82f6', '#06b6d4']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.workThumbnail}
              >
                <FontAwesome6 name="play" size={12} color="#ffffff" />
              </LinearGradient>
              <View style={styles.workInfo}>
                <Text style={styles.workTitle}>旅行vlog</Text>
                <Text style={styles.workStatus}>已完成 • 昨天</Text>
              </View>
              <TouchableOpacity 
                style={styles.workActionButton}
                onPress={handleWorkPlayPress}
                activeOpacity={0.7}
              >
                <FontAwesome6 name="play" size={10} color="rgba(55, 67, 106, 0.6)" />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;

