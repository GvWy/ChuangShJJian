

import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { FontAwesome6 } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import styles from './styles';

const UserProfileScreen = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleSettingsPress = () => {
    router.push('/p-settings');
  };

  const handleMyWorksPress = () => {
    router.push('/p-project_manage?status=completed');
  };

  const handleMyDraftsPress = () => {
    router.push('/p-project_manage?status=draft');
  };

  const handleMyFavoritesPress = () => {
    Alert.alert('提示', '我的收藏功能暂未实现');
  };

  const handleCreationStatsPress = () => {
    Alert.alert('提示', '创作统计功能暂未实现');
  };

  const handleHelpFeedbackPress = () => {
    Alert.alert('提示', '帮助与反馈功能暂未实现');
  };

  const handleAboutUsPress = () => {
    router.push('/p-about_us');
  };

  const handleUserAvatarPress = () => {
    Alert.alert('提示', '个人资料编辑功能暂未实现');
  };

  const handleUserNicknamePress = () => {
    Alert.alert('提示', '个人资料编辑功能暂未实现');
  };

  const handleEditProfilePress = () => {
    Alert.alert('提示', '个人资料编辑功能暂未实现');
  };

  const handleCompletedStatsPress = () => {
    router.push('/p-project_manage?status=completed');
  };

  const handleDraftsStatsPress = () => {
    router.push('/p-project_manage?status=draft');
  };

  const handleTotalTimeStatsPress = () => {
    Alert.alert('提示', '详细统计功能暂未实现');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* 顶部导航 */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.titleSection}>
            <Text style={styles.pageTitle}>个人中心</Text>
          </View>
          
          <View style={styles.headerActions}>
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
        {/* 用户信息卡片 */}
        <View style={styles.userInfoSection}>
          <View style={styles.userProfileCard}>
            <View style={styles.userInfoContent}>
              {/* 用户头像 */}
              <View style={styles.userAvatarContainer}>
                <TouchableOpacity 
                  style={styles.userAvatarButton}
                  onPress={handleUserAvatarPress}
                  activeOpacity={0.8}
                >
                  <LinearGradient
                    colors={['#60A5FA', '#A855F7']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.avatarGradient}
                  >
                    <Image
                      source={{ uri: 'https://s.coze.cn/image/RgXsrRXrpO0/' }}
                      style={styles.avatarImage}
                    />
                  </LinearGradient>
                </TouchableOpacity>
                <View style={styles.avatarStatus} />
              </View>
              
              {/* 用户信息 */}
              <View style={styles.userDetails}>
                <TouchableOpacity 
                  onPress={handleUserNicknamePress}
                  activeOpacity={0.7}
                >
                  <Text style={styles.userNickname}>创作者小王</Text>
                  <Text style={styles.userUid}>UID: 123456789</Text>
                </TouchableOpacity>
              </View>
              
              {/* 编辑按钮 */}
              <TouchableOpacity 
                style={styles.editProfileButton}
                onPress={handleEditProfilePress}
                activeOpacity={0.7}
              >
                <FontAwesome6 name="pen" size={14} color="rgba(55, 67, 106, 0.6)" />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* 统计信息 */}
        <View style={styles.statsSection}>
          <View style={styles.statsGrid}>
            {/* 已完成作品 */}
            <TouchableOpacity 
              style={styles.statCard}
              onPress={handleCompletedStatsPress}
              activeOpacity={0.8}
            >
              <Text style={styles.statNumber}>12</Text>
              <Text style={styles.statLabel}>已完成作品</Text>
            </TouchableOpacity>
            
            {/* 草稿数量 */}
            <TouchableOpacity 
              style={styles.statCard}
              onPress={handleDraftsStatsPress}
              activeOpacity={0.8}
            >
              <Text style={styles.statNumber}>5</Text>
              <Text style={styles.statLabel}>草稿</Text>
            </TouchableOpacity>
            
            {/* 总创作时长 */}
            <TouchableOpacity 
              style={styles.statCard}
              onPress={handleTotalTimeStatsPress}
              activeOpacity={0.8}
            >
              <Text style={styles.statNumber}>48h</Text>
              <Text style={styles.statLabel}>总创作时长</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 功能菜单 */}
        <View style={styles.menuSection}>
          <View style={styles.menuContainer}>
            {/* 我的作品 */}
            <TouchableOpacity 
              style={[styles.menuItem, styles.menuItemWithBorder]}
              onPress={handleMyWorksPress}
              activeOpacity={0.7}
            >
              <View style={styles.menuItemContent}>
                <LinearGradient
                  colors={['#3B82F6', '#2563EB']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.menuIcon}
                >
                  <FontAwesome6 name="video" size={14} color="#FFFFFF" />
                </LinearGradient>
                <View style={styles.menuText}>
                  <Text style={styles.menuTitle}>我的作品</Text>
                  <Text style={styles.menuDesc}>查看已完成的作品</Text>
                </View>
              </View>
              <FontAwesome6 name="chevron-right" size={14} color="rgba(55, 67, 106, 0.6)" />
            </TouchableOpacity>
            
            {/* 我的草稿 */}
            <TouchableOpacity 
              style={[styles.menuItem, styles.menuItemWithBorder]}
              onPress={handleMyDraftsPress}
              activeOpacity={0.7}
            >
              <View style={styles.menuItemContent}>
                <LinearGradient
                  colors={['#F97316', '#EA580C']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.menuIcon}
                >
                  <FontAwesome6 name="pen" size={14} color="#FFFFFF" />
                </LinearGradient>
                <View style={styles.menuText}>
                  <Text style={styles.menuTitle}>我的草稿</Text>
                  <Text style={styles.menuDesc}>继续编辑草稿作品</Text>
                </View>
              </View>
              <FontAwesome6 name="chevron-right" size={14} color="rgba(55, 67, 106, 0.6)" />
            </TouchableOpacity>
            
            {/* 我的收藏 */}
            <TouchableOpacity 
              style={[styles.menuItem, styles.menuItemWithBorder]}
              onPress={handleMyFavoritesPress}
              activeOpacity={0.7}
            >
              <View style={styles.menuItemContent}>
                <LinearGradient
                  colors={['#EC4899', '#DB2777']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.menuIcon}
                >
                  <FontAwesome6 name="heart" size={14} color="#FFFFFF" />
                </LinearGradient>
                <View style={styles.menuText}>
                  <Text style={styles.menuTitle}>我的收藏</Text>
                  <Text style={styles.menuDesc}>收藏的素材和模板</Text>
                </View>
              </View>
              <FontAwesome6 name="chevron-right" size={14} color="rgba(55, 67, 106, 0.6)" />
            </TouchableOpacity>
            
            {/* 创作统计 */}
            <TouchableOpacity 
              style={styles.menuItem}
              onPress={handleCreationStatsPress}
              activeOpacity={0.7}
            >
              <View style={styles.menuItemContent}>
                <LinearGradient
                  colors={['#10B981', '#059669']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.menuIcon}
                >
                  <FontAwesome6 name="chart-column" size={14} color="#FFFFFF" />
                </LinearGradient>
                <View style={styles.menuText}>
                  <Text style={styles.menuTitle}>创作统计</Text>
                  <Text style={styles.menuDesc}>查看详细创作数据</Text>
                </View>
              </View>
              <FontAwesome6 name="chevron-right" size={14} color="rgba(55, 67, 106, 0.6)" />
            </TouchableOpacity>
          </View>
        </View>

        {/* 其他功能 */}
        <View style={styles.otherSection}>
          <View style={styles.menuContainer}>
            {/* 帮助与反馈 */}
            <TouchableOpacity 
              style={[styles.menuItem, styles.menuItemWithBorder]}
              onPress={handleHelpFeedbackPress}
              activeOpacity={0.7}
            >
              <View style={styles.menuItemContent}>
                <LinearGradient
                  colors={['#8B5CF6', '#7C3AED']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.menuIcon}
                >
                  <FontAwesome6 name="circle-question" size={14} color="#FFFFFF" />
                </LinearGradient>
                <View style={styles.menuText}>
                  <Text style={styles.menuTitle}>帮助与反馈</Text>
                  <Text style={styles.menuDesc}>使用帮助和问题反馈</Text>
                </View>
              </View>
              <FontAwesome6 name="chevron-right" size={14} color="rgba(55, 67, 106, 0.6)" />
            </TouchableOpacity>
            
            {/* 关于我们 */}
            <TouchableOpacity 
              style={styles.menuItem}
              onPress={handleAboutUsPress}
              activeOpacity={0.7}
            >
              <View style={styles.menuItemContent}>
                <LinearGradient
                  colors={['#6B7280', '#4B5563']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.menuIcon}
                >
                  <FontAwesome6 name="circle-info" size={14} color="#FFFFFF" />
                </LinearGradient>
                <View style={styles.menuText}>
                  <Text style={styles.menuTitle}>关于我们</Text>
                  <Text style={styles.menuDesc}>版本信息和公司介绍</Text>
                </View>
              </View>
              <FontAwesome6 name="chevron-right" size={14} color="rgba(55, 67, 106, 0.6)" />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default UserProfileScreen;

