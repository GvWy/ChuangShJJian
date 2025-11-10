

import { StyleSheet, Platform } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  
  // 顶部导航
  header: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
    paddingHorizontal: 24,
    paddingVertical: 16,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(248, 250, 252, 0.8)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  pageTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'rgba(8, 13, 30, 0.9)',
  },
  shareButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(248, 250, 252, 0.8)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // 主要内容
  mainContent: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingVertical: 24,
    paddingBottom: 120,
  },

  // 原视频信息
  originalVideoSection: {
    marginBottom: 32,
  },
  originalVideoCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 20,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  videoCoverContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  videoCover: {
    width: '100%',
    height: 192,
    borderRadius: 12,
  },
  videoDuration: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  videoDurationText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '500',
  },
  videoPlatform: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: 'rgba(8, 13, 30, 0.9)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  videoPlatformText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '500',
  },
  videoInfo: {
    gap: 8,
  },
  videoTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: 'rgba(8, 13, 30, 0.9)',
    lineHeight: 24,
  },
  videoMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  videoStats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  videoStatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  videoStatText: {
    fontSize: 14,
    color: 'rgba(55, 67, 106, 0.6)',
  },
  videoDate: {
    fontSize: 14,
    color: 'rgba(55, 67, 106, 0.6)',
  },

  // 推荐视频
  recommendedSection: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: 'rgba(8, 13, 30, 0.9)',
    marginBottom: 16,
  },
  recommendedVideosList: {
    gap: 16,
  },
  recommendedVideoCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 20,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  recommendedVideoContent: {
    flexDirection: 'row',
    gap: 16,
  },
  recommendedCoverContainer: {
    position: 'relative',
    flexShrink: 0,
  },
  recommendedCover: {
    width: 96,
    height: 64,
    borderRadius: 8,
  },
  recommendedDuration: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 2,
  },
  recommendedDurationText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: '500',
  },
  recommendedInfo: {
    flex: 1,
    justifyContent: 'space-between',
  },
  recommendedTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: 'rgba(8, 13, 30, 0.9)',
    lineHeight: 18,
    marginBottom: 8,
  },
  recommendedMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  recommendedStatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  recommendedStatText: {
    fontSize: 12,
    color: 'rgba(55, 67, 106, 0.6)',
  },
  recommendedPlatform: {
    fontSize: 12,
    color: 'rgba(55, 67, 106, 0.6)',
  },

  // 标题分析
  titleAnalysisSection: {
    marginBottom: 32,
  },
  titleAnalysisCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 20,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  keywordsSection: {
    marginBottom: 24,
  },
  subSectionTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: 'rgba(8, 13, 30, 0.9)',
    marginBottom: 12,
  },
  keywordsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  keywordTag: {
    backgroundColor: 'rgba(8, 13, 30, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  keywordTagSelected: {
    backgroundColor: 'rgba(8, 13, 30, 0.9)',
  },
  keywordText: {
    fontSize: 14,
    color: 'rgba(8, 13, 30, 0.9)',
    fontWeight: '500',
  },
  keywordTextSelected: {
    color: '#ffffff',
  },
  titleStructureSection: {
    gap: 12,
  },
  titleStructureList: {
    gap: 12,
  },
  structureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  structureBullet: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(8, 13, 30, 0.9)',
    marginTop: 8,
    flexShrink: 0,
  },
  structureContent: {
    flex: 1,
  },
  structureTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: 'rgba(8, 13, 30, 0.9)',
    marginBottom: 4,
  },
  structureDescription: {
    fontSize: 12,
    color: 'rgba(55, 67, 106, 0.6)',
    lineHeight: 16,
  },

  // 文案提取
  copyExtractionSection: {
    marginBottom: 32,
  },
  copyExtractionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 20,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  copyContent: {
    gap: 16,
  },
  copyItem: {
    backgroundColor: 'rgba(248, 250, 252, 0.8)',
    borderRadius: 12,
    padding: 16,
  },
  copyItemTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: 'rgba(8, 13, 30, 0.9)',
    marginBottom: 8,
  },
  copyItemContent: {
    fontSize: 14,
    color: 'rgba(55, 67, 106, 0.6)',
    lineHeight: 20,
  },

  // 内容结构分析
  contentStructureSection: {
    marginBottom: 32,
  },
  contentStructureCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 20,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  durationAnalysis: {
    marginBottom: 24,
  },
  durationChart: {
    gap: 12,
  },
  durationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  durationLabel: {
    width: 64,
    fontSize: 14,
    color: 'rgba(55, 67, 106, 0.6)',
  },
  durationBarContainer: {
    flex: 1,
    height: 8,
    backgroundColor: '#e2e8f0',
    borderRadius: 4,
  },
  durationBar: {
    height: 8,
    backgroundColor: 'rgba(8, 13, 30, 0.9)',
    borderRadius: 4,
  },
  durationTime: {
    fontSize: 14,
    color: 'rgba(55, 67, 106, 0.6)',
    width: 40,
    textAlign: 'right',
  },
  rhythmAnalysis: {
    gap: 12,
  },
  rhythmList: {
    gap: 12,
  },
  rhythmItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  rhythmBullet: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(8, 13, 30, 0.9)',
    marginTop: 8,
    flexShrink: 0,
  },
  rhythmContent: {
    flex: 1,
  },
  rhythmTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: 'rgba(8, 13, 30, 0.9)',
    marginBottom: 4,
  },
  rhythmDescription: {
    fontSize: 12,
    color: 'rgba(55, 67, 106, 0.6)',
    lineHeight: 16,
  },

  // 底部操作
  bottomAction: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    paddingHorizontal: 24,
    paddingVertical: 24,
    paddingBottom: Platform.select({
      ios: 34,
      android: 24,
    }),
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  startEditButton: {
    backgroundColor: 'rgba(8, 13, 30, 0.9)',
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  startEditButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
});

