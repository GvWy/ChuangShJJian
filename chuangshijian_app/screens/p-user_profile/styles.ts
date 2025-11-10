

import { StyleSheet, Platform } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  
  // 顶部导航
  header: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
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
  
  titleSection: {
    flex: 1,
  },
  
  pageTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'rgba(8, 13, 30, 0.9)',
  },
  
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  settingsButton: {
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
    paddingVertical: 32,
  },
  
  // 用户信息卡片
  userInfoSection: {
    marginBottom: 32,
  },
  
  userProfileCard: {
    backgroundColor: '#FFFFFF',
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
  
  userInfoContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  userAvatarContainer: {
    position: 'relative',
    marginRight: 16,
  },
  
  userAvatarButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    overflow: 'hidden',
  },
  
  avatarGradient: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  
  avatarStatus: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    width: 20,
    height: 20,
    backgroundColor: '#10B981',
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  
  userDetails: {
    flex: 1,
  },
  
  userNickname: {
    fontSize: 18,
    fontWeight: '600',
    color: 'rgba(8, 13, 30, 0.9)',
    marginBottom: 4,
  },
  
  userUid: {
    fontSize: 14,
    color: 'rgba(55, 67, 106, 0.6)',
  },
  
  editProfileButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(248, 250, 252, 0.8)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  // 统计信息
  statsSection: {
    marginBottom: 32,
  },
  
  statsGrid: {
    flexDirection: 'row',
    gap: 16,
  },
  
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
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
  
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'rgba(8, 13, 30, 0.9)',
    marginBottom: 4,
  },
  
  statLabel: {
    fontSize: 14,
    color: 'rgba(55, 67, 106, 0.6)',
    textAlign: 'center',
  },
  
  // 功能菜单
  menuSection: {
    marginBottom: 32,
  },
  
  otherSection: {
    marginBottom: 32,
  },
  
  menuContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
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
  
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
  },
  
  menuItemWithBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  
  menuItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  
  menuText: {
    flex: 1,
  },
  
  menuTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: 'rgba(8, 13, 30, 0.9)',
    marginBottom: 2,
  },
  
  menuDesc: {
    fontSize: 14,
    color: 'rgba(55, 67, 106, 0.6)',
  },
});

