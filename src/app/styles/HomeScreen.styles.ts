import { StyleSheet } from 'react-native';

export const colors = {
  primary: '#89F336',
  primaryLight: '#E7FAD4',
  primaryDark: '#326609',
  background: '#FAFAFC',
  text: '#101116',
  secondaryText: '#77829D',
  border: '#DDE0E8',
};

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },

  container: {
    flex: 1,
    width: '100%',
    maxWidth: 760,
    alignSelf: 'center',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 14,
  },

  title: {
    fontSize: 36,
    fontWeight: '700',
    color: colors.text,
    letterSpacing: -1,
  },

  addButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  addIcon: {
    width: 24,
    height: 24,
    tintColor: '#FFF',
  },

  filterSection: {
    paddingHorizontal: 20,
    paddingBottom: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },

  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#D5DAE7',
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
  },

  filterIcon: {
    width: 19,
    height: 19,
  },

  dropdownIcon: {
    width: 14,
    height: 14,
  },

  rotatedIcon: {
    transform: [{ rotate: '180deg' }],
  },

  filterText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
  },

  dropdown: {
    marginTop: 8,
    maxHeight: 200,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
    flexGrow: 0,
  },

  option: {
    paddingHorizontal: 14,
    paddingVertical: 12,
  },

  optionText: {
    fontSize: 15,
    color: colors.text,
  },

  selectedOption: {
    fontWeight: '600',
    color: colors.primaryDark,
  },

  list: {
    flex: 1,
  },

  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },

  recipeRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },

  recipeImage: {
    borderRadius: 10,
    flexShrink: 0,
  },

  imagePlaceholder: {
    backgroundColor: colors.primaryLight,
    borderRadius: 10,
  },

  recipeInfo: {
    flex: 1,
    gap: 6,
    alignSelf: 'flex-start',
  },

  recipeTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: colors.text,
  },

  recipeTypeContainer: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primaryLight,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },

  recipeType: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.primaryDark,
  },

  chevronIcon: {
    width: 16,
    height: 20,
    flexShrink: 0,
    alignSelf: 'center',
  },

  centerContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  emptyText: {
    textAlign: 'center',
    color: colors.secondaryText,
    marginTop: 30,
    fontSize: 16,
  },
});