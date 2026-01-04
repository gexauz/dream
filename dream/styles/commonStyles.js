import { StyleSheet } from 'react-native';

const colors = {
  primary: '#3d1e00',   // Dark Brown
  secondary: '##efc24f', // Gold
  background: '#f4f6f9',
  white: '#ffffff',
  textDark: '#222222',
  textLight: '#777777',
  border: '#ddd',
  greyLight: '#f1f1f1',
  greyDark: '#555555',
  red: '#dc3545',
  green: '#28a745',
  shadow: 'rgba(61, 30, 0, 0.2)',
};

export const commonColors = colors;

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  // Tabs
  tabsRow: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderColor: colors.border,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Titles
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    marginBottom: 12,
    color: colors.textLight,
  },

  // Rows & Columns
  row: {
    flexDirection: 'row',
    marginBottom: 12,
    gap: 5,
  },
  column: {
    flex: 1,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textLight,
    marginBottom: 6,
  },
  content: {
    fontSize: 14,
    color: colors.primary,
    marginBottom: 6,
  },

  // Table
  tableRowHeader: {
    flexDirection: 'row',
    backgroundColor: colors.greyLight,
    paddingVertical: 5,
    paddingHorizontal: 5,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.border,
  },
  tableHeader: {
    flex: 1,
    fontSize: 10,
    fontWeight: 'bold',
    color: colors.textDark,
  },
  tableRow: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderColor: colors.border,
  },
  tableCell: {
    flex: 1,
    fontSize: 10,
    color: colors.textDark,
  },

  // Card-style Input
  inputCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: colors.shadow,
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  inputIcon: {
    marginRight: 8,
    color: colors.primary,
  },
  inputField: {
    flex: 1,
    fontSize: 14,
    color: colors.textDark,
  },

  // File item
  fileItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    padding: 10,
    marginTop: 10,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: colors.shadow,
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
    elevation: 1,
  },
  fileTextSmall: {
    fontSize: 13,
    color: colors.green,
    marginLeft: 8,
    flexShrink: 1,
  },

  // Utility
  contentSmall: {
    fontSize: 13,
    color: '#333',
    marginBottom: 5,
  },
  errorText: {
    color: colors.red,
    fontSize: 18,
    textAlign: 'center',
    marginTop: 20,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginVertical: 10,
  },
   statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 10,
  },
  statusBtn: {
    flex: 1,
    paddingVertical: 15,
    borderRadius: 8,
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: commonColors.primary,
    alignItems: 'center',
    backgroundColor: commonColors.white,
  },
  statusBtnActive: {
    backgroundColor: commonColors.primary,
  },
  statusBtnInactive: {
    backgroundColor: commonColors.secondary,
  },
  statusText: {
    fontSize: 16,
    fontWeight: '600',
    color: commonColors.primary,
  },
  statusTextActive: {
    color: commonColors.white,
  },
  statusTextInactive: {
    color: commonColors.primary,
  },
});
