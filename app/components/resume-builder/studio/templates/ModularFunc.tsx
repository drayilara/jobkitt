export const renderIfNotEmpty = (data: string | any[], Component: any) => {
  return data && data.length > 0 ? Component : null;
};
