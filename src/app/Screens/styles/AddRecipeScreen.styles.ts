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
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    minHeight: 44,
    width: 80,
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
    gap: 20,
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

  // Recipe type selector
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

  // Text inputs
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

  multilineInput: {
    textAlignVertical: 'top',
  },

  ingredientsInput: {
    minHeight: 110,
  },

  stepsInput: {
    minHeight: 110,
  },

  // Image picker
  imagePicker: {
    width: '100%',
    aspectRatio: 3.5,
    minHeight: 90,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.border,
    borderRadius: 12,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },

  imagePickerSelected: {
    aspectRatio: 2.1,
    borderWidth: 0,
  },

  imagePrompt: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },

  cameraIcon: {
    width: 26,
    height: 26,
    tintColor: colors.primaryDark,
  },

  imagePromptText: {
    fontSize: 14,
    color: colors.placeholder,
  },

  imagePreview: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },

  removeImageButton: {
    alignSelf: 'flex-end',
    paddingVertical: 4,
  },

  removeImageText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.danger,
  },

  // Save button
  submitButton: {
    minHeight: 50,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  submitText: {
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
});