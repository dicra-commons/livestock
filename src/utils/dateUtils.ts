export const formatDate = (d: string) => {
  if (!d) return '';
  return new Date(d).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const parseDDMMYYYYToISO = (dateStr: string): string => {
  if (!dateStr) return '';

  const [day, month, year] = dateStr.split('-');
  return `${year}-${month}-${day}`;
};
