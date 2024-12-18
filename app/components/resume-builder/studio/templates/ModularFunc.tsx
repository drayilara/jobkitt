export const renderIfNotEmpty = (data: string | any[], Component: any) => {
  return data && data.length > 0 ? Component : null;
};

export const scalingFactors = {
  heading: 2.3,
  subheading: 1,
  bodyText: 1.0,
  smallText: 0.86,
  links: 0.86,
  sectionTitle: 1.14,
  bulletPoints: 0.86,
  quote: 1.2,
  caption: 0.8,
  footer: 0.7,
  dateText: 0.9,
  skillLevel: 0.95,
  contactTitle: 1.0,
  contactValue: 0.72,
};

export const calculateFontSize = (baseFontSize, type) => {
  return `${baseFontSize * scalingFactors[type]}px`;
};
