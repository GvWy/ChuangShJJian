

import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, Alert, } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { FontAwesome6 } from '@expo/vector-icons';
import styles from './styles';

interface VideoInfo {
  id: string;
  title: string;
  coverUrl: string;
  duration: string;
  platform: string;
  views: string;
  likes: string;
  publishDate: string;
}

interface RecommendedVideo {
  id: string;
  title: string;
  coverUrl: string;
  duration: string;
  platform: string;
  views: string;
}

interface TitleStructure {
  title: string;
  description: string;
}

interface CopyItem {
  title: string;
  content: string;
}

interface DurationItem {
  label: string;
  percentage: number;
  time: string;
}

interface RhythmItem {
  title: string;
  description: string;
}

const TrendAnalyzeScreen: React.FC = () => {
  const router = useRouter();
  const params = useLocalSearchParams();
  const projectId = params.project_id as string || 'default_project';

  const [isLoading, setIsLoading] = useState(false);
  const [selectedKeywords, setSelectedKeywords] = useState<string[]>([]);

  // 模拟数据
  const originalVideo: VideoInfo = {
    id: '1',
    title: '10个让你快速提升视频质量的剪辑技巧，新手必看！',
    coverUrl: 'https://s.coze.cn/image/bp15q5WiE4k/',
    duration: '02:34',
    platform: '抖音',
    views: '125.6万',
    likes: '8.9万',
    publishDate: '2天前',
  };

  const recommendedVideos: RecommendedVideo[] = [
    {
      id: '1',
      title: '5个简单实用的剪辑技巧，让你的视频瞬间提升档次',
      coverUrl: 'https://s.coze.cn/image/Fj781TGkvOw/',
      duration: '03:12',
      platform: '抖音',
      views: '89.2万',
    },
    {
      id: '2',
      title: '从0到1学会视频剪辑，新手入门必看教程',
      coverUrl: 'https://s.coze.cn/image/UmDblffuB-0/',
      duration: '04:56',
      platform: '快手',
      views: '156.8万',
    },
    {
      id: '3',
      title: '专业剪辑师不会告诉你的10个秘诀',
      coverUrl: 'https://s.coze.cn/image/voSdoiu8_-g/',
      duration: '02:45',
      platform: '小红书',
      views: '74.3万',
    },
  ];

  const keywords = [
    '剪辑技巧',
    '新手必看',
    '视频质量',
    '快速提升',
    '教程',
    '入门',
    '实用',
    '技巧分享',
  ];

  const titleStructures: TitleStructure[] = [
    {
      title: '数字式标题',
      description: '使用具体数字增加可信度和吸引力',
    },
    {
      title: '目标用户明确',
      description: '直接点明"新手必看"，精准定位受众',
    },
    {
      title: '利益承诺',
      description: '承诺"快速提升视频质量"，提供明确价值',
    },
  ];

  const copyItems: CopyItem[] = [
    {
      title: '开场文案',
      content: '大家好！今天要和大家分享10个超级实用的剪辑技巧，让你的视频质量瞬间提升一个档次！不管你是刚入门的新手，还是有一定经验的创作者，这些技巧都会对你有帮助。',
    },
    {
      title: '中间内容',
      content: '第一个技巧是关于转场的运用。很多新手容易滥用转场效果，其实简单的淡入淡出往往效果更好...第二个技巧是字幕的重要性，清晰的字幕能让观众更好地理解内容...',
    },
    {
      title: '结尾引导',
      content: '以上就是今天要分享的10个剪辑技巧，希望对大家有帮助！如果觉得有用的话，别忘了点赞、关注、转发三连哦！我们下期再见！',
    },
  ];

  const durationItems: DurationItem[] = [
    { label: '开场', percentage: 15, time: '0:23' },
    { label: '技巧讲解', percentage: 70, time: '1:45' },
    { label: '结尾', percentage: 15, time: '0:26' },
  ];

  const rhythmItems: RhythmItem[] = [
    {
      title: '快速开场',
      description: '前10秒直接点明主题，抓住观众注意力',
    },
    {
      title: '均匀节奏',
      description: '每个技巧讲解时间控制在10-15秒，保持稳定节奏',
    },
    {
      title: '互动结尾',
      description: '结尾引导观众互动，提高完播率和互动率',
    },
  ];

  const handleBackPress = () => {
    if (router.canGoBack()) {
      router.back();
    }
  };

  const handleSharePress = () => {
    Alert.alert('分享', '分享分析结果功能');
  };

  const handleStartEditPress = () => {
    router.push(`/p-editor?project_id=${projectId}`);
  };

  const handleRecommendedVideoPress = (video: RecommendedVideo) => {
    Alert.alert('推荐视频', `查看${video.title}详情`);
  };

  const handleKeywordPress = (keyword: string) => {
    setSelectedKeywords(prev =>
      prev.includes(keyword)
        ? prev.filter(k => k !== keyword)
        : [...prev, keyword]
    );
  };

  const renderOriginalVideo = () => (
    <View style={styles.originalVideoSection}>
      <View style={styles.originalVideoCard}>
        <View style={styles.videoCoverContainer}>
          <Image
            source={{ uri: originalVideo.coverUrl }}
            style={styles.videoCover}
            resizeMode="cover"
          />
          <View style={styles.videoDuration}>
            <Text style={styles.videoDurationText}>{originalVideo.duration}</Text>
          </View>
          <View style={styles.videoPlatform}>
            <Text style={styles.videoPlatformText}>{originalVideo.platform}</Text>
          </View>
        </View>
        
        <View style={styles.videoInfo}>
          <Text style={styles.videoTitle}>{originalVideo.title}</Text>
          <View style={styles.videoMeta}>
            <View style={styles.videoStats}>
              <View style={styles.videoStatItem}>
                <FontAwesome6 name="eye" size={12} color="rgba(55, 67, 106, 0.6)" />
                <Text style={styles.videoStatText}>{originalVideo.views}</Text>
              </View>
              <View style={styles.videoStatItem}>
                <FontAwesome6 name="heart" size={12} color="rgba(55, 67, 106, 0.6)" />
                <Text style={styles.videoStatText}>{originalVideo.likes}</Text>
              </View>
            </View>
            <Text style={styles.videoDate}>{originalVideo.publishDate}</Text>
          </View>
        </View>
      </View>
    </View>
  );

  const renderRecommendedVideos = () => (
    <View style={styles.recommendedSection}>
      <Text style={styles.sectionTitle}>同类爆款推荐</Text>
      
      <View style={styles.recommendedVideosList}>
        {recommendedVideos.map((video) => (
          <TouchableOpacity
            key={video.id}
            style={styles.recommendedVideoCard}
            onPress={() => handleRecommendedVideoPress(video)}
            activeOpacity={0.7}
          >
            <View style={styles.recommendedVideoContent}>
              <View style={styles.recommendedCoverContainer}>
                <Image
                  source={{ uri: video.coverUrl }}
                  style={styles.recommendedCover}
                  resizeMode="cover"
                />
                <View style={styles.recommendedDuration}>
                  <Text style={styles.recommendedDurationText}>{video.duration}</Text>
                </View>
              </View>
              <View style={styles.recommendedInfo}>
                <Text style={styles.recommendedTitle} numberOfLines={2}>
                  {video.title}
                </Text>
                <View style={styles.recommendedMeta}>
                  <View style={styles.recommendedStatItem}>
                    <FontAwesome6 name="eye" size={10} color="rgba(55, 67, 106, 0.6)" />
                    <Text style={styles.recommendedStatText}>{video.views}</Text>
                  </View>
                  <Text style={styles.recommendedPlatform}>{video.platform}</Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderTitleAnalysis = () => (
    <View style={styles.titleAnalysisSection}>
      <Text style={styles.sectionTitle}>标题分析</Text>
      
      <View style={styles.titleAnalysisCard}>
        <View style={styles.keywordsSection}>
          <Text style={styles.subSectionTitle}>高频关键词</Text>
          <View style={styles.keywordsContainer}>
            {keywords.map((keyword) => (
              <TouchableOpacity
                key={keyword}
                style={[
                  styles.keywordTag,
                  selectedKeywords.includes(keyword) && styles.keywordTagSelected,
                ]}
                onPress={() => handleKeywordPress(keyword)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.keywordText,
                    selectedKeywords.includes(keyword) && styles.keywordTextSelected,
                  ]}
                >
                  {keyword}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        
        <View style={styles.titleStructureSection}>
          <Text style={styles.subSectionTitle}>标题结构特点</Text>
          <View style={styles.titleStructureList}>
            {titleStructures.map((structure, index) => (
              <View key={index} style={styles.structureItem}>
                <View style={styles.structureBullet} />
                <View style={styles.structureContent}>
                  <Text style={styles.structureTitle}>{structure.title}</Text>
                  <Text style={styles.structureDescription}>{structure.description}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      </View>
    </View>
  );

  const renderCopyExtraction = () => (
    <View style={styles.copyExtractionSection}>
      <Text style={styles.sectionTitle}>文案提取</Text>
      
      <View style={styles.copyExtractionCard}>
        <View style={styles.copyContent}>
          {copyItems.map((item, index) => (
            <View key={index} style={styles.copyItem}>
              <Text style={styles.copyItemTitle}>{item.title}</Text>
              <Text style={styles.copyItemContent}>{item.content}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );

  const renderContentStructure = () => (
    <View style={styles.contentStructureSection}>
      <Text style={styles.sectionTitle}>内容结构分析</Text>
      
      <View style={styles.contentStructureCard}>
        <View style={styles.durationAnalysis}>
          <Text style={styles.subSectionTitle}>时长分布</Text>
          <View style={styles.durationChart}>
            {durationItems.map((item, index) => (
              <View key={index} style={styles.durationItem}>
                <Text style={styles.durationLabel}>{item.label}</Text>
                <View style={styles.durationBarContainer}>
                  <View
                    style={[
                      styles.durationBar,
                      { width: `${item.percentage}%` },
                    ]}
                  />
                </View>
                <Text style={styles.durationTime}>{item.time}</Text>
              </View>
            ))}
          </View>
        </View>
        
        <View style={styles.rhythmAnalysis}>
          <Text style={styles.subSectionTitle}>节奏特点</Text>
          <View style={styles.rhythmList}>
            {rhythmItems.map((item, index) => (
              <View key={index} style={styles.rhythmItem}>
                <View style={styles.rhythmBullet} />
                <View style={styles.rhythmContent}>
                  <Text style={styles.rhythmTitle}>{item.title}</Text>
                  <Text style={styles.rhythmDescription}>{item.description}</Text>
                </View>
              </View>
            ))}
          </View>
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
            <TouchableOpacity
              style={styles.backButton}
              onPress={handleBackPress}
              activeOpacity={0.7}
            >
              <FontAwesome6 name="arrow-left" size={14} color="rgba(55, 67, 106, 0.6)" />
            </TouchableOpacity>
            <Text style={styles.pageTitle}>爆款分析</Text>
          </View>
          
          <TouchableOpacity
            style={styles.shareButton}
            onPress={handleSharePress}
            activeOpacity={0.7}
          >
            <FontAwesome6 name="share-nodes" size={14} color="rgba(55, 67, 106, 0.6)" />
          </TouchableOpacity>
        </View>
      </View>

      {/* 主要内容区域 */}
      <ScrollView
        style={styles.mainContent}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {renderOriginalVideo()}
        {renderRecommendedVideos()}
        {renderTitleAnalysis()}
        {renderCopyExtraction()}
        {renderContentStructure()}
      </ScrollView>

      {/* 底部开始剪辑按钮 */}
      <View style={styles.bottomAction}>
        <TouchableOpacity
          style={styles.startEditButton}
          onPress={handleStartEditPress}
          activeOpacity={0.8}
        >
          <FontAwesome6 name="pen-to-square" size={20} color="#ffffff" />
          <Text style={styles.startEditButtonText}>开始剪辑</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default TrendAnalyzeScreen;

