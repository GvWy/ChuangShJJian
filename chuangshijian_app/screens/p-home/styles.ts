

import { StyleSheet, Platform } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  
  // 加载遮罩
  loadingOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  // 顶部导航
  header: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.05)',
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
  
  logoSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  appLogo: {
    width: 32,
    height: 32,
    backgroundColor: 'rgba(8, 13, 30, 0.9)',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  
  appTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'rgba(8, 13, 30, 0.9)',
  },
  
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  
  userAvatarButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(55, 67, 106, 0.38)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  settingsButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(248, 250, 252, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  // 主要内容区域
  mainContent: {
    flex: 1,
  },
  
  scrollContent: {
    paddingHorizontal: 24,
    paddingVertical: 32,
    paddingBottom: 100, // 为底部导航栏留出空间
  },
  
  // 欢迎区域
  welcomeSection: {
    marginBottom: 48,
  },
  
  welcomeTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'rgba(8, 13, 30, 0.9)',
    marginBottom: 8,
  },
  
  welcomeSubtitle: {
    fontSize: 16,
    color: 'rgba(55, 67, 106, 0.6)',
  },
  
  // 主要操作按钮
  mainActions: {
    marginBottom: 48,
    gap: 16,
  },
  
  startCreateButton: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  
  gradientButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
    gap: 12,
  },
  
  startCreateButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
  },
  
  extractVideoButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
    backgroundColor: 'rgba(248, 250, 252, 0.8)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.1)',
    gap: 12,
  },
  
  extractVideoButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: 'rgba(8, 13, 30, 0.9)',
  },
  
  // 功能特色
  featuresSection: {
    marginBottom: 32,
  },
  
  featuresTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: 'rgba(8, 13, 30, 0.9)',
    marginBottom: 24,
  },
  
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  
  featureCard: {
    width: '47%',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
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
  
  featureIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  
  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: 'rgba(8, 13, 30, 0.9)',
    marginBottom: 8,
  },
  
  featureDesc: {
    fontSize: 14,
    color: 'rgba(55, 67, 106, 0.6)',
    lineHeight: 20,
  },
  
  // 最近作品预览
  recentWorks: {
    marginBottom: 32,
  },
  
  recentWorksHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  
  recentWorksTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: 'rgba(8, 13, 30, 0.9)',
  },
  
  viewAllWorks: {
    fontSize: 14,
    color: 'rgba(55, 67, 106, 0.6)',
  },
  
  recentWorksList: {
    gap: 12,
  },
  
  workItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    gap: 16,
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
  
  workThumbnail: {
    width: 64,
    height: 48,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  workInfo: {
    flex: 1,
  },
  
  workTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: 'rgba(8, 13, 30, 0.9)',
    marginBottom: 4,
  },
  
  workStatus: {
    fontSize: 12,
    color: 'rgba(55, 67, 106, 0.6)',
  },
  
  workActionButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(248, 250, 252, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

