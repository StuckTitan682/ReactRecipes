import { StyleSheet } from 'react-native';

export const colors = {
  primary: '#89F336',
  primaryLight: '#E7FAD4',
  primaryDark: '#326609',
  background: '#FAFAFC',
  text: '#101116',
  secondaryText: '#505663',
  border: '#DDE0E8',
  danger: '#D93636',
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

  // Header

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },

  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    minHeight: 44,
  },

  backIcon: {
    width: 22,
    height: 22,
    tintColor: colors.primaryDark,
  },

  backText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primaryDark,
  },

  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  iconButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 22,
  },

  editIcon: {
    width: 22,
    height: 22,
    tintColor: colors.primaryDark,
  },

  deleteIcon: {
    width: 22,
    height: 22,
    tintColor: colors.primaryDark,
  },

  // Scrollable content

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    paddingBottom: 24,
  },

  // Recipe image

  imageContainer: {
    width: '100%',
    aspectRatio: 1.3,
    overflow: 'hidden',
    flexShrink: 0,
  },

  recipeImage: {
    width: '100%',
    height: '100%',
  },

  imagePlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: colors.primaryLight,
  },

  // Recipe information

  content: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },

  recipeTypeContainer: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primaryLight,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginBottom: 6,
  },

  recipeType: {
    fontSize: 11,
    fontWeight: '500',
    color: colors.primaryDark,
  },

  recipeTitle: {
    fontSize: 26,
    fontWeight: '700',
    letterSpacing: -0.6,
    color: colors.text,
  },

  // Ingredients and steps

  section: {
    marginTop: 22,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 10,
  },

  listItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    marginBottom: 6,
  },

  bullet: {
    fontSize: 17,
    lineHeight: 24,
    color: colors.primaryDark,
  },

  itemText: {
    flex: 1,
    fontSize: 16,
    lineHeight: 24,
    color: colors.text,
  },

  stepItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginBottom: 10,
  },

  stepNumber: {
    minWidth: 24,
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '600',
    color: colors.primaryDark,
  },

  // Loading and error states

  centerContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  errorText: {
    fontSize: 16,
    textAlign: 'center',
    color: colors.secondaryText,
  },
});