import { StyleSheet } from 'react-native';

export const colors = {
  primary: '#89F336',
  primaryLight: '#E7FAD4',
  primaryDark: '#326609',
  background: '#FAFAFC',
  surface: '#FFFFFF',
  text: '#101116',
  placeholder: '#77829D',
  border: '#D5DAE7',
  danger: '#D93636',
};

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },

  flex: {
    flex: 1,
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
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },

  backButton: {
    width: 80,
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },

  backIcon: {
    width: 20,
    height: 20,
    tintColor: colors.primaryDark,
  },

  backText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primaryDark,
  },

  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
  },

  headerSpacer: {
    width: 80,
  },

  // Form

  form: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 24,
    gap: 18,
  },

  field: {
    gap: 8,
  },

  label: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },

  required: {
    color: colors.danger,
  },

  // Recipe Type

  selectButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 48,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    backgroundColor: colors.surface,
  },

  utensilsIcon: {
    width: 20,
    height: 20,
    tintColor: colors.text,
  },

  selectText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
    color: colors.text,
  },

  chevronIcon: {
    width: 16,
    height: 16,
    tintColor: colors.text,
  },

  rotatedIcon: {
    transform: [{ rotate: '180deg' }],
  },

  dropdown: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: colors.surface,
  },

  dropdownOption: {
    paddingHorizontal: 14,
    paddingVertical: 12,
  },

  selectedOption: {
    backgroundColor: colors.primaryLight,
  },

  optionText: {
    fontSize: 15,
    color: colors.text,
  },

  // Text Inputs

  input: {
    minHeight: 48,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    backgroundColor: colors.surface,
    fontSize: 16,
    color: colors.text,
  },

  ingredientsInput: {
    minHeight: 120,
    textAlignVertical: 'top',
  },

  stepsInput: {
    minHeight: 150,
    textAlignVertical: 'top',
  },

  // Photo

  imageRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: 12,
  },

  imagePreviewContainer: {
    flex: 1,
    aspectRatio: 1.6,
    maxHeight: 180,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: colors.primaryLight,
  },

  imagePreview: {
    width: '100%',
    height: '100%',
  },

  changePhotoButton: {
    flex: 1.2,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.border,
    borderRadius: 12,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 8,
  },

  cameraIcon: {
    width: 26,
    height: 26,
    tintColor: colors.primaryDark,
  },

  changePhotoText: {
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
    color: colors.primaryDark,
  },

  // Save Button

  saveButton: {
    minHeight: 50,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  saveButtonText: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.text,
  },

  buttonPressed: {
    opacity: 0.8,
  },

  buttonDisabled: {
    opacity: 0.6,
  },

  // Validation

  inputError: {
    borderColor: colors.danger,
  },

  errorText: {
    fontSize: 13,
    color: colors.danger,
  },

  centerContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
});