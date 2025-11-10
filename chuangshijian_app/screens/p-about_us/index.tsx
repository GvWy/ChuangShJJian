

import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { FontAwesome6 } from '@expo/vector-icons';
import styles from './styles';

const AboutUsScreen = () => {
  const router = useRouter();

  const handleBackPress = () => {
    if (router.canGoBack()) {
      router.back();
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* 顶部导航 */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={handleBackPress}
          activeOpacity={0.7}
        >
          <FontAwesome6 name="arrow-left" size={14} color="rgba(55, 67, 106, 0.6)" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>关于我们</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* 应用信息卡片 */}
        <View style={styles.appInfoCard}>
          {/* 应用Logo */}
          <View style={styles.logoContainer}>
            <View style={styles.logo}>
              <FontAwesome6 name="video" size={32} color="#ffffff" />
            </View>
          </View>
          
          {/* 应用名称 */}
          <Text style={styles.appName}>创视剪</Text>
          
          {/* 版本信息 */}
          <View style={styles.versionInfo}>
            <Text style={styles.versionLabel}>版本</Text>
            <Text style={styles.versionNumber}>1.0.0</Text>
          </View>
          
          {/* 应用描述 */}
          <Text style={styles.appDescription}>
            专为短视频创作者设计的智能剪辑工具{'\n'}
            让优质内容创作变得简单高效
          </Text>
          
          {/* 核心特色 */}
          <View style={styles.featuresContainer}>
            <View style={styles.featureItem}>
              <View style={[styles.featureIcon, styles.featureIconBlue]}>
                <FontAwesome6 name="chart-line" size={18} color="#ffffff" />
              </View>
              <Text style={styles.featureText}>爆款分析</Text>
            </View>
            
            <View style={styles.featureItem}>
              <View style={[styles.featureIcon, styles.featureIconPurple]}>
                <FontAwesome6 name="wand-magic-sparkles" size={18} color="#ffffff" />
              </View>
              <Text style={styles.featureText}>智能剪辑</Text>
            </View>
            
            <View style={styles.featureItem}>
              <View style={[styles.featureIcon, styles.featureIconGreen]}>
                <FontAwesome6 name="pen-fancy" size={18} color="#ffffff" />
              </View>
              <Text style={styles.featureText}>文案助手</Text>
            </View>
          </View>
        </View>

        {/* 公司信息 */}
        <View style={styles.companyInfoCard}>
          <Text style={styles.sectionTitle}>公司信息</Text>
          
          <View style={styles.companyDetails}>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>公司名称</Text>
              <Text style={styles.infoValue}>创视科技有限公司</Text>
            </View>
            
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>公司地址</Text>
              <Text style={styles.infoValueAddress}>
                北京市朝阳区科技园区{'\n'}
                创新大厦A座1501室
              </Text>
            </View>
            
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>联系邮箱</Text>
              <Text style={styles.infoValue}>support@chuangshijian.com</Text>
            </View>
            
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>客服电话</Text>
              <Text style={styles.infoValue}>400-888-9999</Text>
            </View>
          </View>
        </View>

        {/* 版权信息 */}
        <View style={styles.copyrightCard}>
          <Text style={styles.sectionTitle}>版权信息</Text>
          
          <View style={styles.copyrightContent}>
            <Text style={styles.copyrightText}>
              © 2024 创视科技有限公司 版权所有
            </Text>
            
            <Text style={styles.rightsText}>
              本软件及其所有内容受版权法和国际版权条约保护。未经授权，不得复制、分发或修改本软件的任何部分。
            </Text>
            
            <Text style={styles.licenseText}>
              本应用使用的第三方库和组件均遵循其各自的开源许可证。
            </Text>
          </View>
        </View>

        {/* 底部信息 */}
        <View style={styles.footerSection}>
          <Text style={styles.buildInfo}>Build 20240101.001</Text>
          <Text style={styles.releaseDate}>发布日期：2024年1月1日</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AboutUsScreen;

