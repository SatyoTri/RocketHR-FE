const useValidation = () => {
  const validateEmail = (email: string): boolean => {
    const re = /\S+@\S+\.\S+/;
    return re.test(email);
  };

  const required = (
    value: string | number | Date | null | undefined
  ): string | boolean => {
    return (
      (value !== null && value !== undefined && value !== '') || 'Required'
    );
  };

  const minValue =
    (min: number) =>
    (value: number | null | undefined): string | boolean => {
      return (
        (value !== null && value !== undefined && value >= min) || 'Required'
      );
    };

  const positiveNumber = (
    value: number | null | undefined
  ): string | boolean => {
    return (value !== null && value !== undefined && value > 0) || 'Required';
  };

  return { validateEmail, required, minValue, positiveNumber };
};

export default useValidation;
