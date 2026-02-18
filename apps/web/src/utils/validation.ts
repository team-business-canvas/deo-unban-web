export const validateEmail = (email: string): boolean => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
};

export const validatePhone = (phone: string): boolean => {
  const digits = phone.replace(/-/g, "");
  return /^010\d{7,8}$/.test(digits);
};

export const formatPhone = (input: string): string => {
  const digits = input.replace(/[^0-9]/g, "");
  if (digits.length <= 3) {
    return digits;
  } else if (digits.length <= 7) {
    return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  } else {
    return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7, 11)}`;
  }
};
