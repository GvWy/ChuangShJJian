

import { StyleSheet, Dimensions, Platform } from 'react-native';

const { width: screenWidth } = Dimensions.get('window');

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  scrollView: {
    flex: 1,
  },
  
  // 顶部导航
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  headerButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(248, 250, 252, 0.8)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  projectInfo: {
    flex: 1,
    alignItems: 'center',
  },
  projectTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: 'rgba(8, 13, 30, 0.9)',
  },
  videoDuration: {
    fontSize: 12,
    color: 'rgba(55, 67, 106, 0.6)',
    marginTop: 2,
  },
  
  // 视频预览区域
  videoPreviewSection: {
    paddingHorizontal: 16,
    paddingVertical: 24,
  },
  videoPreviewContainer: {
    position: 'relative',
    borderRadius: 16,
    overflow: 'hidden',
    aspectRatio: 16 / 9,
    backgroundColor: '#000000',
  },
  videoPreview: {
    flex: 1,
  },
  videoPreviewImage: {
    width: '100%',
    height: '100%',
  },
  videoControls: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  playPauseButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  playIcon: {
    marginLeft: 2,
  },
  currentTimeContainer: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  currentTimeText: {
    color: '#ffffff',
    fontSize: 14,
  },
  
  // 时间轴区域
  timelineSection: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  timelineContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 20,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  timelineHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  timelineTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: 'rgba(8, 13, 30, 0.9)',
  },
  timelineZoom: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  zoomButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(248, 250, 252, 0.8)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  timelineTracks: {
    position: 'relative',
  },
  playhead: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 2,
    backgroundColor: 'rgba(239, 68, 68, 0.8)',
    borderRadius: 1,
    zIndex: 10,
  },
  track: {
    backgroundColor: 'rgba(248, 250, 252, 0.8)',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    position: 'relative',
  },
  trackHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  trackLabel: {
    fontSize: 12,
    color: 'rgba(55, 67, 106, 0.6)',
  },
  trackDuration: {
    fontSize: 12,
    color: 'rgba(55, 67, 106, 0.6)',
  },
  trackContent: {
    position: 'relative',
    height: 32,
    backgroundColor: '#f1f5f9',
    borderRadius: 8,
  },
  videoClip: {
    position: 'absolute',
    left: 16,
    top: 4,
    width: 256,
    height: 24,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  audioClip: {
    position: 'absolute',
    left: 16,
    top: 4,
    width: 256,
    height: 24,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  subtitleClip: {
    position: 'absolute',
    top: 4,
    height: 24,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    width: 64,
  },
  
  // 功能工具栏
  toolbarSection: {
    paddingHorizontal: 16,
    marginBottom: 96,
  },
  toolbarContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 20,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  toolbarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  toolButton: {
    flex: 1,
    minWidth: (screenWidth - 64) / 4,
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
  },
  toolButtonActive: {
    backgroundColor: 'rgba(8, 13, 30, 0.9)',
  },
  toolButtonInactive: {
    backgroundColor: 'rgba(248, 250, 252, 0.8)',
  },
  toolButtonText: {
    fontSize: 12,
    marginTop: 4,
  },
  toolButtonTextActive: {
    color: '#ffffff',
  },
  toolButtonTextInactive: {
    color: 'rgba(55, 67, 106, 0.6)',
  },
  
  // 导出按钮
  exportButton: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  exportButtonGradient: {
    width: '100%',
    height: '100%',
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  // 弹窗样式
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  exportModalContent: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    width: '100%',
    maxWidth: 400,
  },
  exportModalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: 'rgba(8, 13, 30, 0.9)',
    textAlign: 'center',
    marginBottom: 16,
  },
  resolutionSection: {
    marginBottom: 24,
  },
  resolutionLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: 'rgba(8, 13, 30, 0.9)',
    marginBottom: 8,
  },
  resolutionOptions: {
    gap: 8,
  },
  resolutionOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 8,
  },
  resolutionOptionSelected: {
    borderColor: 'rgba(8, 13, 30, 0.9)',
    backgroundColor: 'rgba(8, 13, 30, 0.05)',
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#e2e8f0',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  radioButtonSelected: {
    borderColor: 'rgba(8, 13, 30, 0.9)',
  },
  radioButtonInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(8, 13, 30, 0.9)',
  },
  resolutionOptionText: {
    fontSize: 14,
    color: 'rgba(8, 13, 30, 0.9)',
  },
  exportActions: {
    flexDirection: 'row',
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 12,
    backgroundColor: 'rgba(248, 250, 252, 0.8)',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: 'rgba(8, 13, 30, 0.9)',
  },
  confirmButton: {
    flex: 1,
    borderRadius: 12,
    overflow: 'hidden',
  },
  confirmButtonGradient: {
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#ffffff',
  },
  
  // 进度弹窗
  progressModalContent: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    width: '100%',
    maxWidth: 400,
    alignItems: 'center',
  },
  progressIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  progressTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: 'rgba(8, 13, 30, 0.9)',
    marginBottom: 8,
  },
  progressSubtitle: {
    fontSize: 14,
    color: 'rgba(55, 67, 106, 0.6)',
    marginBottom: 16,
    textAlign: 'center',
  },
  progressBarContainer: {
    width: '100%',
    height: 8,
    backgroundColor: '#e2e8f0',
    borderRadius: 4,
    marginBottom: 16,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: 'rgba(8, 13, 30, 0.9)',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 12,
    color: 'rgba(55, 67, 106, 0.6)',
  },
  
  // 底部间距
  bottomSpacing: {
    height: 120,
  },
});

