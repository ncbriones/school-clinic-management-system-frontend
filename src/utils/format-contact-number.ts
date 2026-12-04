export const formatContactNumber = (contactNumber?: string | null) => {
  const digits = contactNumber?.replace(/\D/g, "") ?? "";
  if (!digits) return "N/A";

  const nationalNumber = digits.startsWith("63")
    ? digits.slice(2)
    : digits.startsWith("0")
      ? digits.slice(1)
      : digits;

  return `(+63) ${nationalNumber}`;
};
