

import { StyleSheet, Platform } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  
  // 顶部导航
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
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(248, 250, 252, 0.8)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: 'rgba(8, 13, 30, 0.9)',
  },
  
  // 滚动视图
  scrollView: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  
  // 应用信息卡片
  appInfoCard: {
    backgroundColor: '#ffffff',
    margin: 24,
    borderRadius: 24,
    padding: 32,
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 20,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  
  logoContainer: {
    marginBottom: 24,
  },
  
  logo: {
    width: 96,
    height: 96,
    backgroundColor: 'rgba(8, 13, 30, 0.9)',
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      ios: {
        shadowColor: 'rgba(8, 13, 30, 0.1)',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 1,
        shadowRadius: 30,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  
  appName: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'rgba(8, 13, 30, 0.9)',
    marginBottom: 12,
  },
  
  versionInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  
  versionLabel: {
    fontSize: 14,
    color: 'rgba(55, 67, 106, 0.6)',
  },
  
  versionNumber: {
    fontSize: 14,
    fontWeight: '500',
    color: 'rgba(8, 13, 30, 0.9)',
    marginLeft: 8,
  },
  
  appDescription: {
    fontSize: 14,
    color: 'rgba(55, 67, 106, 0.6)',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 32,
  },
  
  // 核心特色
  featuresContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  
  featureItem: {
    alignItems: 'center',
    flex: 1,
  },
  
  featureIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  
  featureIconBlue: {
    backgroundColor: '#3b82f6',
  },
  
  featureIconPurple: {
    backgroundColor: '#8b5cf6',
  },
  
  featureIconGreen: {
    backgroundColor: '#10b981',
  },
  
  featureText: {
    fontSize: 12,
    color: 'rgba(55, 67, 106, 0.6)',
    textAlign: 'center',
  },
  
  // 公司信息卡片
  companyInfoCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 24,
    marginBottom: 32,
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
  
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: 'rgba(8, 13, 30, 0.9)',
    marginBottom: 16,
  },
  
  companyDetails: {
    gap: 16,
  },
  
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  
  infoLabel: {
    fontSize: 14,
    color: 'rgba(55, 67, 106, 0.6)',
    marginTop: 2,
  },
  
  infoValue: {
    fontSize: 14,
    fontWeight: '500',
    color: 'rgba(8, 13, 30, 0.9)',
    textAlign: 'right',
    flex: 1,
    marginLeft: 16,
  },
  
  infoValueAddress: {
    fontSize: 14,
    color: 'rgba(8, 13, 30, 0.9)',
    textAlign: 'right',
    flex: 1,
    marginLeft: 16,
    lineHeight: 20,
  },
  
  // 版权信息卡片
  copyrightCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 24,
    marginBottom: 32,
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
  
  copyrightContent: {
    gap: 12,
  },
  
  copyrightText: {
    fontSize: 14,
    color: 'rgba(55, 67, 106, 0.6)',
    lineHeight: 20,
  },
  
  rightsText: {
    fontSize: 14,
    color: 'rgba(55, 67, 106, 0.6)',
    lineHeight: 20,
  },
  
  licenseText: {
    fontSize: 14,
    color: 'rgba(55, 67, 106, 0.6)',
    lineHeight: 20,
  },
  
  // 底部信息
  footerSection: {
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
  
  buildInfo: {
    fontSize: 12,
    color: 'rgba(55, 67, 106, 0.6)',
  },
  
  releaseDate: {
    fontSize: 12,
    color: 'rgba(55, 67, 106, 0.6)',
    marginTop: 4,
  },
});

