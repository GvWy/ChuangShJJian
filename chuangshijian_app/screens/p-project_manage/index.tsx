

import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Modal, Alert, } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { FontAwesome6 } from '@expo/vector-icons';
import styles from './styles';

interface DraftItem {
  id: string;
  title: string;
  duration: string;
  status: string;
  progress: string;
  gradientColors: string[];
}

interface CompletedItem {
  id: string;
  title: string;
  duration: string;
  status: string;
  resolution: string;
  gradientColors: string[];
}

const ProjectManagePage = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'drafts' | 'completed'>('drafts');
  const [isActionModalVisible, setIsActionModalVisible] = useState(false);
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const [draftsList, setDraftsList] = useState<DraftItem[]>([
    {
      id: 'draft_001',
      title: '美食探店视频',
      duration: '02:35',
      status: '草稿 • 2小时前',
      progress: '已完成 60%',
      gradientColors: ['#F472B6', '#A855F7'],
    },
    {
      id: 'draft_002',
      title: '旅行vlog',
      duration: '01:42',
      status: '草稿 • 昨天',
      progress: '已完成 30%',
      gradientColors: ['#60A5FA', '#06B6D4'],
    },
    {
      id: 'draft_003',
      title: '产品介绍',
      duration: '03:15',
      status: '草稿 • 3天前',
      progress: '已完成 80%',
      gradientColors: ['#4ADE80', '#14B8A6'],
    },
  ]);

  const [completedList, setCompletedList] = useState<CompletedItem[]>([
    {
      id: 'completed_001',
      title: '科技评测视频',
      duration: '02:18',
      status: '已完成 • 今天',
      resolution: '1080P • MP4',
      gradientColors: ['#FB923C', '#EF4444'],
    },
    {
      id: 'completed_002',
      title: '生活技巧分享',
      duration: '01:55',
      status: '已完成 • 昨天',
      resolution: '1080P • MP4',
      gradientColors: ['#818CF8', '#A855F7'],
    },
    {
      id: 'completed_003',
      title: '美妆教程',
      duration: '03:22',
      status: '已完成 • 3天前',
      resolution: '720P • MP4',
      gradientColors: ['#F472B6', '#F43F5E'],
    },
    {
      id: 'completed_004',
      title: '健身教学',
      duration: '02:45',
      status: '已完成 • 1周前',
      resolution: '1080P • MP4',
      gradientColors: ['#14B8A6', '#06B6D4'],
    },
    {
      id: 'completed_005',
      title: '宠物日常',
      duration: '01:30',
      status: '已完成 • 2周前',
      resolution: '720P • MP4',
      gradientColors: ['#FBBF24', '#FB923C'],
    },
  ]);

  const handleBackPress = () => {
    if (router.canGoBack()) {
      router.back();
    }
  };

  const handleTabPress = (tab: 'drafts' | 'completed') => {
    setActiveTab(tab);
  };

  const handleDraftEdit = (projectId: string) => {
    router.push(`/p-editor?projectId=${projectId}`);
  };

  const handleCompletedPlay = (projectId: string) => {
    console.log('播放已完成作品:', projectId);
    // 这里可以实现视频播放功能
  };

  const handleActionMenuPress = (projectId: string) => {
    setSelectedProjectId(projectId);
    setIsActionModalVisible(true);
  };

  const handleRenamePress = () => {
    console.log('重命名作品:', selectedProjectId);
    setIsActionModalVisible(false);
    // 这里可以实现重命名功能
  };

  const handleSharePress = () => {
    console.log('分享作品:', selectedProjectId);
    setIsActionModalVisible(false);
    // 这里可以实现分享功能
  };

  const handleDeletePress = () => {
    setIsActionModalVisible(false);
    setIsDeleteModalVisible(true);
  };

  const handleDeleteConfirm = () => {
    console.log('删除作品:', selectedProjectId);
    setIsDeleteModalVisible(false);
    
    // 模拟删除成功，更新列表
    if (selectedProjectId?.startsWith('draft_')) {
      setDraftsList(prev => prev.filter(item => item.id !== selectedProjectId));
    } else {
      setCompletedList(prev => prev.filter(item => item.id !== selectedProjectId));
    }
  };

  const renderDraftItem = (item: DraftItem) => (
    <View key={item.id} style={styles.workCard}>
      <View style={styles.cardContent}>
        <View style={[styles.thumbnail, { backgroundColor: item.gradientColors[0] }]}>
          <FontAwesome6 name="video" size={18} color="#FFFFFF" />
          <View style={styles.durationBadge}>
            <Text style={styles.durationText}>{item.duration}</Text>
          </View>
        </View>
        <View style={styles.workInfo}>
          <Text style={styles.workTitle}>{item.title}</Text>
          <Text style={styles.workStatus}>{item.status}</Text>
          <Text style={styles.workProgress}>{item.progress}</Text>
        </View>
        <View style={styles.workActions}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => handleDraftEdit(item.id)}
          >
            <FontAwesome6 name="pen" size={14} color="rgba(55, 67, 106, 0.6)" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => handleActionMenuPress(item.id)}
          >
            <FontAwesome6 name="ellipsis-vertical" size={14} color="rgba(55, 67, 106, 0.6)" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  const renderCompletedItem = (item: CompletedItem) => (
    <View key={item.id} style={styles.workCard}>
      <View style={styles.cardContent}>
        <View style={[styles.thumbnail, { backgroundColor: item.gradientColors[0] }]}>
          <FontAwesome6 name="play" size={18} color="#FFFFFF" />
          <View style={styles.durationBadge}>
            <Text style={styles.durationText}>{item.duration}</Text>
          </View>
        </View>
        <View style={styles.workInfo}>
          <Text style={styles.workTitle}>{item.title}</Text>
          <Text style={styles.workStatus}>{item.status}</Text>
          <Text style={styles.workProgress}>{item.resolution}</Text>
        </View>
        <View style={styles.workActions}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => handleCompletedPlay(item.id)}
          >
            <FontAwesome6 name="play" size={14} color="rgba(55, 67, 106, 0.6)" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => handleActionMenuPress(item.id)}
          >
            <FontAwesome6 name="ellipsis-vertical" size={14} color="rgba(55, 67, 106, 0.6)" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* 顶部导航 */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.headerLeft}>
            <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
              <FontAwesome6 name="arrow-left" size={14} color="rgba(55, 67, 106, 0.6)" />
            </TouchableOpacity>
            <Text style={styles.pageTitle}>作品管理</Text>
          </View>
        </View>
      </View>

      <ScrollView style={styles.mainContent} showsVerticalScrollIndicator={false}>
        {/* Tab切换区域 */}
        <View style={styles.tabSection}>
          <View style={styles.tabContainer}>
            <TouchableOpacity
              style={[
                styles.tabButton,
                activeTab === 'drafts' ? styles.tabActive : styles.tabInactive,
              ]}
              onPress={() => handleTabPress('drafts')}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === 'drafts' ? styles.tabTextActive : styles.tabTextInactive,
                ]}
              >
                草稿
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.tabButton,
                activeTab === 'completed' ? styles.tabActive : styles.tabInactive,
              ]}
              onPress={() => handleTabPress('completed')}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === 'completed' ? styles.tabTextActive : styles.tabTextInactive,
                ]}
              >
                已完成
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 草稿内容 */}
        {activeTab === 'drafts' && (
          <View style={styles.contentSection}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>我的草稿</Text>
              <Text style={styles.sectionCount}>共{draftsList.length}个</Text>
            </View>
            <View style={styles.workList}>
              {draftsList.map(renderDraftItem)}
            </View>
          </View>
        )}

        {/* 已完成内容 */}
        {activeTab === 'completed' && (
          <View style={styles.contentSection}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>已完成作品</Text>
              <Text style={styles.sectionCount}>共{completedList.length}个</Text>
            </View>
            <View style={styles.workList}>
              {completedList.map(renderCompletedItem)}
            </View>
          </View>
        )}
      </ScrollView>

      {/* 操作菜单模态框 */}
      <Modal
        visible={isActionModalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setIsActionModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <View style={styles.modalHandle} />
              <View style={styles.modalActions}>
                <TouchableOpacity style={styles.modalActionButton} onPress={handleRenamePress}>
                  <FontAwesome6 name="pen" size={18} color="rgba(8, 13, 30, 0.9)" />
                  <Text style={styles.modalActionText}>重命名</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.modalActionButton} onPress={handleSharePress}>
                  <FontAwesome6 name="share" size={18} color="rgba(8, 13, 30, 0.9)" />
                  <Text style={styles.modalActionText}>分享</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.modalActionButton} onPress={handleDeletePress}>
                  <FontAwesome6 name="trash" size={18} color="#EF4444" />
                  <Text style={[styles.modalActionText, styles.deleteText]}>删除</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.modalCancelButton}
                  onPress={() => setIsActionModalVisible(false)}
                >
                  <Text style={styles.modalCancelText}>取消</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </Modal>

      {/* 删除确认模态框 */}
      <Modal
        visible={isDeleteModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setIsDeleteModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.deleteModalContainer}>
            <View style={styles.deleteModalContent}>
              <View style={styles.deleteModalIcon}>
                <View style={styles.deleteIconWrapper}>
                  <FontAwesome6 name="triangle-exclamation" size={24} color="#EF4444" />
                </View>
                <Text style={styles.deleteModalTitle}>删除确认</Text>
                <Text style={styles.deleteModalMessage}>
                  确定要删除这个作品吗？删除后无法恢复。
                </Text>
              </View>
              <View style={styles.deleteModalActions}>
                <TouchableOpacity
                  style={styles.deleteCancelButton}
                  onPress={() => setIsDeleteModalVisible(false)}
                >
                  <Text style={styles.deleteCancelText}>取消</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.deleteConfirmButton}
                  onPress={handleDeleteConfirm}
                >
                  <Text style={styles.deleteConfirmText}>删除</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default ProjectManagePage;

