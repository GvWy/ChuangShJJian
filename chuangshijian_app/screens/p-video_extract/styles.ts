

import { StyleSheet, Platform } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.05)',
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
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(248, 250, 252, 0.8)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'rgba(8, 13, 30, 0.9)',
  },
  mainContent: {
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  descriptionSection: {
    marginBottom: 32,
  },
  descriptionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: 'rgba(8, 13, 30, 0.9)',
    marginBottom: 8,
  },
  descriptionText: {
    fontSize: 14,
    color: 'rgba(55, 67, 106, 0.6)',
  },
  inputSection: {
    marginBottom: 32,
  },
  inputContainer: {
    position: 'relative',
  },
  textInput: {
    height: 96,
    padding: 16,
    paddingRight: 80,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.1)',
    borderRadius: 16,
    backgroundColor: '#ffffff',
    fontSize: 16,
    color: 'rgba(8, 13, 30, 0.9)',
    textAlignVertical: 'top',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
      },
      android: {
        elevation: 1,
      },
    }),
  },
  pasteButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: 'rgba(248, 250, 252, 0.8)',
    borderRadius: 8,
  },
  pasteButtonText: {
    fontSize: 12,
    color: 'rgba(55, 67, 106, 0.6)',
    marginLeft: 4,
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    padding: 12,
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.2)',
    borderRadius: 12,
  },
  errorText: {
    fontSize: 14,
    color: '#ef4444',
    marginLeft: 8,
    flex: 1,
  },
  supportedPlatforms: {
    marginTop: 16,
  },
  platformsLabel: {
    fontSize: 14,
    color: 'rgba(55, 67, 106, 0.6)',
    marginBottom: 8,
  },
  platformsContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  platformBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  douyinBadge: {
    backgroundColor: 'rgba(22, 119, 255, 0.1)',
  },
  kuaishouBadge: {
    backgroundColor: 'rgba(255, 106, 0, 0.1)',
  },
  xiaohongshuBadge: {
    backgroundColor: 'rgba(224, 32, 32, 0.1)',
  },
  bilibiliBadge: {
    backgroundColor: 'rgba(251, 114, 153, 0.1)',
  },
  platformText: {
    fontSize: 12,
    marginLeft: 6,
  },
  douyinText: {
    color: '#1677ff',
  },
  kuaishouText: {
    color: '#ff6a00',
  },
  xiaohongshuText: {
    color: '#e02020',
  },
  bilibiliText: {
    color: '#fb7299',
  },
  actionSection: {
    marginBottom: 32,
  },
  parseButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 16,
    backgroundColor: 'rgba(8, 13, 30, 0.9)',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  parseButtonDisabled: {
    opacity: 0.6,
  },
  parseButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginLeft: 12,
  },
  spinningIcon: {
    // 旋转动画将通过JavaScript控制
  },
  progressSection: {
    marginBottom: 32,
  },
  progressContainer: {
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
        elevation: 3,
      },
    }),
  },
  progressHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  loadingSpinner: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: 'rgba(8, 13, 30, 0.9)',
    borderTopColor: 'transparent',
    borderRadius: 12,
    marginRight: 12,
  },
  progressTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: 'rgba(8, 13, 30, 0.9)',
  },
  progressBarContainer: {
    width: '100%',
    height: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    borderRadius: 4,
    marginBottom: 12,
  },
  progressBar: {
    height: 8,
    backgroundColor: 'rgba(8, 13, 30, 0.9)',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    color: 'rgba(55, 67, 106, 0.6)',
    textAlign: 'center',
  },
  successSection: {
    marginBottom: 32,
  },
  successContainer: {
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
        elevation: 3,
      },
    }),
  },
  successHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  successIcon: {
    width: 24,
    height: 24,
    backgroundColor: '#10b981',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  successTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: 'rgba(8, 13, 30, 0.9)',
  },
  videoPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  videoThumbnail: {
    width: 80,
    height: 56,
    backgroundColor: '#8b5cf6',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  videoInfo: {
    flex: 1,
  },
  videoTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: 'rgba(8, 13, 30, 0.9)',
    marginBottom: 4,
  },
  videoPlatform: {
    fontSize: 12,
    color: 'rgba(55, 67, 106, 0.6)',
    marginBottom: 2,
  },
  videoDuration: {
    fontSize: 12,
    color: 'rgba(55, 67, 106, 0.6)',
  },
  continueButton: {
    backgroundColor: '#10b981',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  continueButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#ffffff',
  },
  tipsSection: {
    marginBottom: 32,
  },
  tipsContainer: {
    backgroundColor: 'rgba(248, 250, 252, 0.8)',
    borderRadius: 16,
    padding: 16,
  },
  tipsTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: 'rgba(8, 13, 30, 0.9)',
    marginBottom: 12,
  },
  tipsList: {
    gap: 8,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  tipText: {
    fontSize: 12,
    color: 'rgba(55, 67, 106, 0.6)',
    marginLeft: 8,
    flex: 1,
    lineHeight: 16,
  },
});

