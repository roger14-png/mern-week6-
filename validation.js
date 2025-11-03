export const validateBugInput = (data) => {
  if (!data.title || data.title.trim() === '') {
    return { valid: false, message: 'Title is required' };
  }
  return { valid: true };
};
