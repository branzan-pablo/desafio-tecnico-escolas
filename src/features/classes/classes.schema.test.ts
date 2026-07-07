import { classFormSchema } from './classes.schema';

describe('classFormSchema', () => {
  it('accepts a valid class', () => {
    const result = classFormSchema.safeParse({
      name: '1º Ano A',
      shift: 'manha',
      schoolYear: 2026,
    });
    expect(result.success).toBe(true);
  });

  it('rejects an unknown shift', () => {
    const result = classFormSchema.safeParse({ name: '1A', shift: 'madrugada', schoolYear: 2026 });
    expect(result.success).toBe(false);
  });

  it('rejects an implausible school year', () => {
    expect(
      classFormSchema.safeParse({ name: '1A', shift: 'manha', schoolYear: 1800 }).success,
    ).toBe(false);
  });

  it('rejects a NaN school year (empty numeric field)', () => {
    expect(
      classFormSchema.safeParse({ name: '1A', shift: 'manha', schoolYear: Number.NaN }).success,
    ).toBe(false);
  });
});
