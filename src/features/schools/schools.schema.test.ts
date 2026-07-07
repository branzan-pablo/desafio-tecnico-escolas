import { schoolFormSchema } from './schools.schema';

describe('schoolFormSchema', () => {
  it('accepts a school with a name and an address', () => {
    expect(schoolFormSchema.safeParse({ name: 'EMEF', address: 'Rua 1' }).success).toBe(true);
  });

  it('rejects an empty name', () => {
    expect(schoolFormSchema.safeParse({ name: '', address: 'Rua 1' }).success).toBe(false);
  });

  it('rejects a blank address', () => {
    expect(schoolFormSchema.safeParse({ name: 'EMEF', address: '   ' }).success).toBe(false);
  });
});
