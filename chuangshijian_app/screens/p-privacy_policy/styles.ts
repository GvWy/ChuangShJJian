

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
  },
  
  scrollContent: {
    paddingHorizontal: 24,
    paddingVertical: 24,
  },
  
  // 更新信息
  updateInfo: {
    alignItems: 'center',
    marginBottom: 32,
  },
  
  updateText: {
    fontSize: 14,
    color: 'rgba(55, 67, 106, 0.6)',
    marginBottom: 4,
  },
  
  // 内容容器
  contentContainer: {
    gap: 24,
  },
  
  // 章节
  section: {
    marginBottom: 24,
  },
  
  // 引言文本
  introText: {
    fontSize: 16,
    lineHeight: 24,
    color: 'rgba(55, 67, 106, 0.8)',
  },
  
  // 章节标题
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: 'rgba(8, 13, 30, 0.9)',
    marginBottom: 12,
  },
  
  // 子标题
  subTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: 'rgba(8, 13, 30, 0.9)',
    marginBottom: 8,
    marginTop: 16,
  },
  
  // 段落文本
  paragraphText: {
    fontSize: 16,
    lineHeight: 24,
    color: 'rgba(55, 67, 106, 0.8)',
    marginBottom: 12,
  },
  
  // 列表容器
  listContainer: {
    marginBottom: 12,
    paddingLeft: 0,
  },
  
  // 列表项
  listItem: {
    fontSize: 16,
    lineHeight: 24,
    color: 'rgba(55, 67, 106, 0.8)',
    marginBottom: 8,
  },
  
  // 联系我们备注
  contactNote: {
    fontSize: 16,
    lineHeight: 24,
    color: 'rgba(55, 67, 106, 0.8)',
    marginTop: 16,
  },
  
  // 结尾声明
  finalStatement: {
    fontSize: 16,
    lineHeight: 24,
    color: 'rgba(55, 67, 106, 0.8)',
  },
});

