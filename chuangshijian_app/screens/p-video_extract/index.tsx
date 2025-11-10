

import React, { useState, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert, Platform, } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { FontAwesome6 } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import styles from './styles';

interface VideoInfo {
  title: string;
  platform: string;
  duration: string;
}

interface ParsingStep {
  progress: number;
  title: string;
  text: string;
}

const VideoExtractScreen = () => {
  const router = useRouter();
  const [videoLink, setVideoLink] = useState('');
  const [isParsing, setIsParsing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [showError, setShowError] = useState(false);
  const [currentProgress, setCurrentProgress] = useState(0);
  const [progressTitle, setProgressTitle] = useState('');
  const [progressText, setProgressText] = useState('');
  const [videoInfo, setVideoInfo] = useState<VideoInfo>({
    title: '',
    platform: '',
    duration: '',
  });

  const parsingSteps: ParsingStep[] = [
    { progress: 20, title: '正在验证链接...', text: '检查链接有效性' },
    { progress: 40, title: '正在获取视频信息...', text: '解析视频元数据' },
    { progress: 60, title: '正在分析视频内容...', text: '提取视频特征' },
    { progress: 80, title: '正在准备分析结果...', text: '生成爆款分析报告' },
    { progress: 100, title: '解析完成', text: '准备跳转到分析页面' },
  ];

  const handleBackPress = () => {
    if (router.canGoBack()) {
      router.back();
    }
  };

  const handlePastePress = async () => {
    try {
      const clipboardContent = await Clipboard.getStringAsync();
      if (clipboardContent) {
        setVideoLink(clipboardContent);
        hideError();
      }
    } catch (error) {
      Alert.alert('错误', '粘贴失败，请重试');
    }
  };

  const hideError = () => {
    setShowError(false);
    setErrorMessage('');
  };

  const showErrorWithMessage = (message: string) => {
    setErrorMessage(message);
    setShowError(true);
  };

  const isValidUrl = (string: string): boolean => {
    try {
      new URL(string);
      return true;
    } catch {
      return false;
    }
  };

  const getMockVideoInfo = (link: string): VideoInfo => {
    let platform = '未知平台';
    let title = '精彩视频内容';
    let duration = '02:30';

    if (link.includes('douyin') || link.includes('tiktok')) {
      platform = '抖音';
      title = '美食探店：这家店的招牌菜太绝了！';
      duration = '01:45';
    } else if (link.includes('kuaishou')) {
      platform = '快手';
      title = '农村生活：今天的收获真不少';
      duration = '02:15';
    } else if (link.includes('xiaohongshu')) {
      platform = '小红书';
      title = '护肤分享：我的晚间护肤流程';
      duration = '03:20';
    } else if (link.includes('bilibili') || link.includes('b23.tv')) {
      platform = 'B站';
      title = '科技评测：这款新产品值得购买吗？';
      duration = '05:40';
    }

    return { title, platform, duration };
  };

  const simulateParsing = (link: string) => {
    let currentStepIndex = 0;

    const interval = setInterval(() => {
      if (currentStepIndex < parsingSteps.length) {
        const step = parsingSteps[currentStepIndex];
        setCurrentProgress(step.progress);
        setProgressTitle(step.title);
        setProgressText(step.text);
        currentStepIndex++;
      } else {
        clearInterval(interval);
        parsingCompleted(link);
      }
    }, 800);
  };

  const parsingCompleted = (link: string) => {
    setIsParsing(false);
    setIsSuccess(true);
    const mockVideoInfo = getMockVideoInfo(link);
    setVideoInfo(mockVideoInfo);
  };

  const handleParsePress = () => {
    const trimmedLink = videoLink.trim();

    if (!trimmedLink) {
      showErrorWithMessage('请输入视频链接');
      return;
    }

    if (!isValidUrl(trimmedLink)) {
      showErrorWithMessage('请输入有效的URL链接');
      return;
    }

    hideError();
    setIsParsing(true);
    setIsSuccess(false);
    setCurrentProgress(0);
    simulateParsing(trimmedLink);
  };

  const handleContinuePress = () => {
    const projectId = 'project_' + Date.now();
    router.push(`/p-trend_analyze?projectId=${projectId}`);
  };

  const handleInputChange = (text: string) => {
    setVideoLink(text);
    hideError();
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* 顶部导航 */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
            <FontAwesome6 name="arrow-left" size={16} color="rgba(55, 67, 106, 0.6)" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>视频提取</Text>
        </View>

        {/* 主要内容区域 */}
        <View style={styles.mainContent}>
          {/* 说明文字 */}
          <View style={styles.descriptionSection}>
            <Text style={styles.descriptionTitle}>输入视频链接</Text>
            <Text style={styles.descriptionText}>支持快手、抖音、小红书、B站等平台视频</Text>
          </View>

          {/* 链接输入区域 */}
          <View style={styles.inputSection}>
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.textInput}
                placeholder="请粘贴或输入视频链接..."
                placeholderTextColor="rgba(55, 67, 106, 0.6)"
                value={videoLink}
                onChangeText={handleInputChange}
                multiline
                numberOfLines={3}
                textAlignVertical="top"
              />
              <TouchableOpacity style={styles.pasteButton} onPress={handlePastePress}>
                <FontAwesome6 name="paste" size={12} color="rgba(55, 67, 106, 0.6)" />
                <Text style={styles.pasteButtonText}>粘贴</Text>
              </TouchableOpacity>
            </View>

            {/* 错误提示 */}
            {showError && (
              <View style={styles.errorContainer}>
                <FontAwesome6 name="circle-exclamation" size={14} color="#ef4444" />
                <Text style={styles.errorText}>{errorMessage}</Text>
              </View>
            )}

            {/* 支持平台展示 */}
            <View style={styles.supportedPlatforms}>
              <Text style={styles.platformsLabel}>支持平台：</Text>
              <View style={styles.platformsContainer}>
                <View style={[styles.platformBadge, styles.douyinBadge]}>
                  <FontAwesome6 name="tiktok" size={12} color="#1677ff" />
                  <Text style={[styles.platformText, styles.douyinText]}>抖音</Text>
                </View>
                <View style={[styles.platformBadge, styles.kuaishouBadge]}>
                  <FontAwesome6 name="video" size={12} color="#ff6a00" />
                  <Text style={[styles.platformText, styles.kuaishouText]}>快手</Text>
                </View>
                <View style={[styles.platformBadge, styles.xiaohongshuBadge]}>
                  <FontAwesome6 name="heart" size={12} color="#e02020" />
                  <Text style={[styles.platformText, styles.xiaohongshuText]}>小红书</Text>
                </View>
                <View style={[styles.platformBadge, styles.bilibiliBadge]}>
                  <FontAwesome6 name="circle-play" size={12} color="#fb7299" />
                  <Text style={[styles.platformText, styles.bilibiliText]}>B站</Text>
                </View>
              </View>
            </View>
          </View>

          {/* 解析按钮 */}
          <View style={styles.actionSection}>
            <TouchableOpacity
              style={[styles.parseButton, isParsing && styles.parseButtonDisabled]}
              onPress={handleParsePress}
              disabled={isParsing}
            >
              <FontAwesome6
                name={isParsing ? 'spinner' : 'wand-magic-sparkles'}
                size={20}
                color="#ffffff"
                style={isParsing && styles.spinningIcon}
              />
              <Text style={styles.parseButtonText}>
                {isParsing ? '解析中...' : '开始解析'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* 解析进度区域 */}
          {isParsing && (
            <View style={styles.progressSection}>
              <View style={styles.progressContainer}>
                <View style={styles.progressHeader}>
                  <View style={styles.loadingSpinner} />
                  <Text style={styles.progressTitle}>{progressTitle}</Text>
                </View>
                <View style={styles.progressBarContainer}>
                  <View style={[styles.progressBar, { width: `${currentProgress}%` }]} />
                </View>
                <Text style={styles.progressText}>{progressText}</Text>
              </View>
            </View>
          )}

          {/* 解析成功预览区域 */}
          {isSuccess && (
            <View style={styles.successSection}>
              <View style={styles.successContainer}>
                <View style={styles.successHeader}>
                  <View style={styles.successIcon}>
                    <FontAwesome6 name="check" size={14} color="#ffffff" />
                  </View>
                  <Text style={styles.successTitle}>解析成功</Text>
                </View>
                <View style={styles.videoPreview}>
                  <View style={styles.videoThumbnail}>
                    <FontAwesome6 name="play" size={18} color="#ffffff" />
                  </View>
                  <View style={styles.videoInfo}>
                    <Text style={styles.videoTitle}>{videoInfo.title}</Text>
                    <Text style={styles.videoPlatform}>来源平台：{videoInfo.platform}</Text>
                    <Text style={styles.videoDuration}>视频时长：{videoInfo.duration}</Text>
                  </View>
                </View>
                <TouchableOpacity style={styles.continueButton} onPress={handleContinuePress}>
                  <Text style={styles.continueButtonText}>查看爆款分析</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

          {/* 使用提示 */}
          <View style={styles.tipsSection}>
            <View style={styles.tipsContainer}>
              <Text style={styles.tipsTitle}>使用提示</Text>
              <View style={styles.tipsList}>
                <View style={styles.tipItem}>
                  <FontAwesome6 name="circle-info" size={12} color="rgba(55, 67, 106, 0.6)" />
                  <Text style={styles.tipText}>确保链接正确且未被删除</Text>
                </View>
                <View style={styles.tipItem}>
                  <FontAwesome6 name="circle-info" size={12} color="rgba(55, 67, 106, 0.6)" />
                  <Text style={styles.tipText}>部分平台可能需要登录才能解析</Text>
                </View>
                <View style={styles.tipItem}>
                  <FontAwesome6 name="circle-info" size={12} color="rgba(55, 67, 106, 0.6)" />
                  <Text style={styles.tipText}>解析时间取决于网络速度</Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default VideoExtractScreen;

