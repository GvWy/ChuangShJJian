

import React, { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image, Modal, Alert, Dimensions, } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { FontAwesome6 } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import styles from './styles';

const { width: screenWidth } = Dimensions.get('window');

interface ToolItem {
  id: string;
  icon: string;
  label: string;
  isActive: boolean;
}

interface ResolutionOption {
  value: string;
  label: string;
}

const EditorScreen: React.FC = () => {
  const router = useRouter();
  const params = useLocalSearchParams();
  
  // 状态管理
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState('00:15');
  const [projectTitle, setProjectTitle] = useState('美食探店视频');
  const [videoDuration, setVideoDuration] = useState('00:45');
  const [selectedToolId, setSelectedToolId] = useState('tool-cut');
  const [isExportModalVisible, setIsExportModalVisible] = useState(false);
  const [isProgressModalVisible, setIsProgressModalVisible] = useState(false);
  const [selectedResolution, setSelectedResolution] = useState('720p');
  const [exportProgress, setExportProgress] = useState(0);
  const [playheadPosition, setPlayheadPosition] = useState(32); // 播放头位置（像素）
  
  const progressIntervalRef = useRef<number | null>(null);

  // 工具列表
  const [toolItems] = useState<ToolItem[]>([
    { id: 'tool-cut', icon: 'scissors', label: '剪辑', isActive: true },
    { id: 'tool-subtitle', icon: 'closed-captioning', label: '字幕', isActive: false },
    { id: 'tool-music', icon: 'music', label: '音乐', isActive: false },
    { id: 'tool-filter', icon: 'palette', label: '滤镜', isActive: false },
    { id: 'tool-effect', icon: 'wand-magic-sparkles', label: '特效', isActive: false },
    { id: 'tool-ai-edit', icon: 'robot', label: '智能剪辑', isActive: false },
    { id: 'tool-copywriter', icon: 'pen-fancy', label: '文案助手', isActive: false },
    { id: 'tool-more', icon: 'ellipsis', label: '更多', isActive: false },
  ]);

  // 分辨率选项
  const resolutionOptions: ResolutionOption[] = [
    { value: '720p', label: '720P (高清)' },
    { value: '1080p', label: '1080P (超清)' },
    { value: '4k', label: '4K (超高清)' },
  ];

  // 处理返回按钮
  const handleBackPress = () => {
    Alert.alert(
      '确认离开',
      '确定要离开吗？未保存的更改将丢失。',
      [
        { text: '取消', style: 'cancel' },
        { 
          text: '确定', 
          onPress: () => {
            if (router.canGoBack()) {
              router.back();
            }
          }
        },
      ]
    );
  };

  // 处理保存草稿
  const handleSaveDraft = () => {
    Alert.alert('提示', '草稿已保存');
  };

  // 处理播放/暂停
  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  // 处理工具选择
  const handleToolSelect = (toolId: string) => {
    setSelectedToolId(toolId);
    
    switch (toolId) {
      case 'tool-cut':
        console.log('切换到剪辑模式');
        break;
      case 'tool-subtitle':
        console.log('切换到字幕模式');
        break;
      case 'tool-music':
        console.log('切换到音乐模式');
        break;
      case 'tool-filter':
        console.log('切换到滤镜模式');
        break;
      case 'tool-effect':
        console.log('切换到特效模式');
        break;
      case 'tool-ai-edit':
        console.log('执行智能剪辑');
        Alert.alert('提示', 'AI正在分析视频...');
        break;
      case 'tool-copywriter':
        const projectId = params.project_id || 'project1';
        router.push(`/p-copywriter?project_id=${projectId}`);
        break;
      case 'tool-more':
        console.log('显示更多工具');
        break;
    }
  };

  // 处理时间轴缩放
  const handleZoomIn = () => {
    Alert.alert('提示', '时间轴已放大');
  };

  const handleZoomOut = () => {
    Alert.alert('提示', '时间轴已缩小');
  };

  // 处理时间轴点击
  const handleTimelinePress = (event: any) => {
    const { locationX } = event.nativeEvent;
    const timelineWidth = screenWidth - 32; // 减去padding
    const position = Math.max(4, Math.min(locationX, timelineWidth - 4));
    setPlayheadPosition(position);
  };

  // 处理导出按钮
  const handleExportPress = () => {
    setIsExportModalVisible(true);
  };

  // 处理取消导出
  const handleCancelExport = () => {
    setIsExportModalVisible(false);
  };

  // 处理确认导出
  const handleConfirmExport = () => {
    setIsExportModalVisible(false);
    setIsProgressModalVisible(true);
    setExportProgress(0);
    
    // 模拟导出进度
    progressIntervalRef.current = setInterval(() => {
      setExportProgress(prev => {
        const newProgress = prev + Math.random() * 15;
        if (newProgress >= 100) {
          if (progressIntervalRef.current) {
            clearInterval(progressIntervalRef.current);
          }
          setTimeout(() => {
            setIsProgressModalVisible(false);
            Alert.alert('导出成功', '视频已保存到相册');
            const projectId = params.project_id || 'project1';
            setTimeout(() => {
              router.push(`/p-project_manage?project_id=${projectId}&status=completed`);
            }, 1500);
          }, 500);
          return 100;
        }
        return newProgress;
      });
    }, 200) as unknown as number;
  };

  // 清理定时器
  React.useEffect(() => {
    return () => {
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
      }
    };
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* 顶部导航 */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.headerButton} onPress={handleBackPress}>
            <FontAwesome6 name="arrow-left" size={16} color="rgba(55, 67, 106, 0.6)" />
          </TouchableOpacity>
          
          <View style={styles.projectInfo}>
            <Text style={styles.projectTitle}>{projectTitle}</Text>
            <Text style={styles.videoDuration}>{videoDuration}</Text>
          </View>
          
          <TouchableOpacity style={styles.headerButton} onPress={handleSaveDraft}>
            <FontAwesome6 name="floppy-disk" size={16} color="rgba(55, 67, 106, 0.6)" />
          </TouchableOpacity>
        </View>

        {/* 视频预览区域 */}
        <View style={styles.videoPreviewSection}>
          <View style={styles.videoPreviewContainer}>
            <LinearGradient
              colors={['#9333ea', '#ec4899', '#ef4444']}
              style={styles.videoPreview}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Image
                source={{ uri: 'https://s.coze.cn/image/C00F6uf2vv4/' }}
                style={styles.videoPreviewImage}
                resizeMode="cover"
              />
            </LinearGradient>
            
            {!isPlaying && (
              <View style={styles.videoControls}>
                <TouchableOpacity style={styles.playPauseButton} onPress={handlePlayPause}>
                  <FontAwesome6 name="play" size={20} color="rgba(8, 13, 30, 0.9)" style={styles.playIcon} />
                </TouchableOpacity>
              </View>
            )}
            
            <View style={styles.currentTimeContainer}>
              <Text style={styles.currentTimeText}>{currentTime} / {videoDuration}</Text>
            </View>
          </View>
        </View>

        {/* 时间轴区域 */}
        <View style={styles.timelineSection}>
          <View style={styles.timelineContainer}>
            <View style={styles.timelineHeader}>
              <Text style={styles.timelineTitle}>时间轴</Text>
              <View style={styles.timelineZoom}>
                <TouchableOpacity style={styles.zoomButton} onPress={handleZoomOut}>
                  <FontAwesome6 name="minus" size={12} color="rgba(55, 67, 106, 0.6)" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.zoomButton} onPress={handleZoomIn}>
                  <FontAwesome6 name="plus" size={12} color="rgba(55, 67, 106, 0.6)" />
                </TouchableOpacity>
              </View>
            </View>
            
            <TouchableOpacity style={styles.timelineTracks} onPress={handleTimelinePress} activeOpacity={1}>
              {/* 播放头 */}
              <View style={[styles.playhead, { left: playheadPosition }]} />
              
              {/* 视频轨道 */}
              <View style={styles.track}>
                <View style={styles.trackHeader}>
                  <Text style={styles.trackLabel}>视频</Text>
                  <Text style={styles.trackDuration}>00:45</Text>
                </View>
                <View style={styles.trackContent}>
                  <LinearGradient
                    colors={['rgba(8, 13, 30, 0.7)', 'rgba(55, 67, 106, 0.6)']}
                    style={styles.videoClip}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                  >
                    <FontAwesome6 name="video" size={12} color="#ffffff" />
                  </LinearGradient>
                </View>
              </View>
              
              {/* 音频轨道 */}
              <View style={styles.track}>
                <View style={styles.trackHeader}>
                  <Text style={styles.trackLabel}>音频</Text>
                  <Text style={styles.trackDuration}>00:45</Text>
                </View>
                <View style={styles.trackContent}>
                  <LinearGradient
                    colors={['rgba(59, 130, 246, 0.3)', 'rgba(37, 99, 235, 0.2)']}
                    style={styles.audioClip}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                  >
                    <FontAwesome6 name="music" size={12} color="#2563eb" />
                  </LinearGradient>
                </View>
              </View>
              
              {/* 字幕轨道 */}
              <View style={styles.track}>
                <View style={styles.trackHeader}>
                  <Text style={styles.trackLabel}>字幕</Text>
                  <Text style={styles.trackDuration}>3条</Text>
                </View>
                <View style={styles.trackContent}>
                  <LinearGradient
                    colors={['rgba(16, 185, 129, 0.3)', 'rgba(5, 150, 105, 0.2)']}
                    style={[styles.subtitleClip, { left: 8 }]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                  >
                    <FontAwesome6 name="text-height" size={12} color="#059669" />
                  </LinearGradient>
                  <LinearGradient
                    colors={['rgba(16, 185, 129, 0.3)', 'rgba(5, 150, 105, 0.2)']}
                    style={[styles.subtitleClip, { left: 32, width: 80 }]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                  >
                    <FontAwesome6 name="text-height" size={12} color="#059669" />
                  </LinearGradient>
                  <LinearGradient
                    colors={['rgba(16, 185, 129, 0.3)', 'rgba(5, 150, 105, 0.2)']}
                    style={[styles.subtitleClip, { left: 64, width: 48 }]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                  >
                    <FontAwesome6 name="text-height" size={12} color="#059669" />
                  </LinearGradient>
                </View>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* 功能工具栏 */}
        <View style={styles.toolbarSection}>
          <View style={styles.toolbarContainer}>
            <View style={styles.toolbarGrid}>
              {toolItems.map((tool) => (
                <TouchableOpacity
                  key={tool.id}
                  style={[
                    styles.toolButton,
                    selectedToolId === tool.id ? styles.toolButtonActive : styles.toolButtonInactive
                  ]}
                  onPress={() => handleToolSelect(tool.id)}
                >
                  <FontAwesome6 
                    name={tool.icon as any} 
                    size={18} 
                    color={selectedToolId === tool.id ? '#ffffff' : 'rgba(55, 67, 106, 0.6)'} 
                  />
                  <Text style={[
                    styles.toolButtonText,
                    selectedToolId === tool.id ? styles.toolButtonTextActive : styles.toolButtonTextInactive
                  ]}>
                    {tool.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        {/* 底部间距 */}
        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* 导出按钮 */}
      <TouchableOpacity style={styles.exportButton} onPress={handleExportPress}>
        <LinearGradient
          colors={['rgba(8, 13, 30, 0.9)', 'rgba(55, 67, 106, 0.8)']}
          style={styles.exportButtonGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <FontAwesome6 name="download" size={20} color="#ffffff" />
        </LinearGradient>
      </TouchableOpacity>

      {/* 导出设置弹窗 */}
      <Modal
        visible={isExportModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={handleCancelExport}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.exportModalContent}>
            <Text style={styles.exportModalTitle}>导出设置</Text>
            
            <View style={styles.resolutionSection}>
              <Text style={styles.resolutionLabel}>分辨率</Text>
              <View style={styles.resolutionOptions}>
                {resolutionOptions.map((option) => (
                  <TouchableOpacity
                    key={option.value}
                    style={[
                      styles.resolutionOption,
                      selectedResolution === option.value && styles.resolutionOptionSelected
                    ]}
                    onPress={() => setSelectedResolution(option.value)}
                  >
                    <View style={[
                      styles.radioButton,
                      selectedResolution === option.value && styles.radioButtonSelected
                    ]}>
                      {selectedResolution === option.value && (
                        <View style={styles.radioButtonInner} />
                      )}
                    </View>
                    <Text style={styles.resolutionOptionText}>{option.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
            
            <View style={styles.exportActions}>
              <TouchableOpacity style={styles.cancelButton} onPress={handleCancelExport}>
                <Text style={styles.cancelButtonText}>取消</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.confirmButton} onPress={handleConfirmExport}>
                <LinearGradient
                  colors={['rgba(8, 13, 30, 0.9)', 'rgba(55, 67, 106, 0.8)']}
                  style={styles.confirmButtonGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <Text style={styles.confirmButtonText}>开始导出</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* 导出进度弹窗 */}
      <Modal
        visible={isProgressModalVisible}
        transparent={true}
        animationType="fade"
      >
        <View style={styles.modalOverlay}>
          <View style={styles.progressModalContent}>
            <View style={styles.progressIcon}>
              <FontAwesome6 name="download" size={24} color="rgba(8, 13, 30, 0.9)" />
            </View>
            <Text style={styles.progressTitle}>正在导出...</Text>
            <Text style={styles.progressSubtitle}>请稍候，视频正在处理中</Text>
            
            <View style={styles.progressBarContainer}>
              <View style={[styles.progressBar, { width: `${exportProgress}%` }]} />
            </View>
            
            <Text style={styles.progressText}>{Math.round(exportProgress)}%</Text>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default EditorScreen;

