export function formatPhone(value) {
  let digits = value.replace(/\D/g, "").slice(0, 11);

  if (digits.startsWith("8")) {
    digits = `7${digits.slice(1)}`;
  } else if (digits && !digits.startsWith("7")) {
    digits = `7${digits}`.slice(0, 11);
  }

  let formatted = "+7";

  if (digits.length > 1) {
    formatted += ` (${digits.slice(1, 4)}`;
  }

  if (digits.length >= 4) {
    formatted += ")";
  }

  if (digits.length > 4) {
    formatted += ` ${digits.slice(4, 7)}`;
  }

  if (digits.length > 7) {
    formatted += `-${digits.slice(7, 9)}`;
  }

  if (digits.length > 9) {
    formatted += `-${digits.slice(9, 11)}`;
  }

  return digits ? formatted : "";
}

export function getCaretAfterDigits(value, digitsCount) {
  if (digitsCount <= 0) {
    return 0;
  }

  let digits = 0;

  for (let index = 0; index < value.length; index += 1) {
    if (/\d/.test(value[index])) {
      digits += 1;
      if (digits === digitsCount) {
        return index + 1;
      }
    }
  }

  return value.length;
}
