export function mapErrors(errors: Array<any>) {
  const stringErrorsArrays = []
  errors.forEach(({ constraints }) => {
    constraints && Object.values(constraints).map((error) => stringErrorsArrays.push(error))

  });

  return stringErrorsArrays;
}