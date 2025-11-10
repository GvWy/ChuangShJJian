

import { StyleSheet, Platform } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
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
    fontSize: 20,
    fontWeight: 'bold',
    color: 'rgba(8, 13, 30, 0.9)',
  },
  scrollView: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  appInfoSection: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 32,
  },
  appInfoCard: {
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
  appInfoContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  appLogo: {
    width: 64,
    height: 64,
    backgroundColor: 'rgba(8, 13, 30, 0.9)',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  appDetails: {
    flex: 1,
  },
  appName: {
    fontSize: 18,
    fontWeight: '600',
    color: 'rgba(8, 13, 30, 0.9)',
    marginBottom: 4,
  },
  appVersion: {
    fontSize: 14,
    color: 'rgba(55, 67, 106, 0.6)',
    marginBottom: 4,
  },
  appDescription: {
    fontSize: 14,
    color: 'rgba(55, 67, 106, 0.6)',
  },
  settingsSection: {
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
  settingsGroup: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    marginBottom: 24,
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
  groupTitle: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    fontSize: 14,
    fontWeight: '500',
    color: 'rgba(55, 67, 106, 0.6)',
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
});

