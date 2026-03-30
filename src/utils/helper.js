export const generateMemberCodes = (data) => {
  const counters = {};

  return data.map((member) => {
    const des = member.designation.toUpperCase();

    if (!counters[des]) {
      counters[des] = 1;
    } else {
      counters[des]++;
    }

    const code = `${des}${String(counters[des]).padStart(5, '0')}`;

    return {
      ...member,
      code,
    };
  });
};

const getDesignationKey = (value) => {
  if (value.includes('AM') && !value.includes('AAM')) return 'AM';
  if (value.includes('AAM')) return 'AAM';
  if (value.includes('TL')) return 'TL';
  if (value.includes('MM')) return 'MM';
  if (value.includes('VRA')) return 'VRA';
  return '';
};

export const generateNextCode = (designation, data) => {
  const key = getDesignationKey(designation);

  const filtered = data.filter((m) => m.designation === key);

  if (filtered.length === 0) {
    return `${key}00001`;
  }

  const last = parseInt(filtered.length);
  return `${key}${String(last).padStart(5, '0')}`;
};
