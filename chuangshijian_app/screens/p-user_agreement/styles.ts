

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
    fontSize: 20,
    fontWeight: 'bold',
    color: 'rgba(8, 13, 30, 0.9)',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingVertical: 24,
  },
  agreementContainer: {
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
  effectiveDateContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  effectiveDateText: {
    fontSize: 14,
    color: 'rgba(55, 67, 106, 0.6)',
    marginBottom: 4,
  },
  contentSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: 'rgba(8, 13, 30, 0.9)',
    marginBottom: 12,
    lineHeight: 22,
  },
  sectionText: {
    fontSize: 14,
    color: 'rgba(55, 67, 106, 0.8)',
    lineHeight: 22,
    marginBottom: 8,
  },
  listContainer: {
    marginBottom: 12,
    paddingLeft: 0,
  },
  listItem: {
    fontSize: 14,
    color: 'rgba(55, 67, 106, 0.8)',
    lineHeight: 22,
    marginBottom: 6,
  },
  contactContainer: {
    marginBottom: 12,
    paddingLeft: 0,
  },
  contactItem: {
    fontSize: 14,
    color: 'rgba(55, 67, 106, 0.8)',
    lineHeight: 22,
    marginBottom: 6,
  },
  agreementFooter: {
    alignItems: 'center',
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 0, 0, 0.05)',
  },
  footerText: {
    fontSize: 14,
    color: 'rgba(55, 67, 106, 0.6)',
    textAlign: 'center',
  },
});

