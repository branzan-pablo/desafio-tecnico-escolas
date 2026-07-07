import { toSchool, toSchoolList } from './schools.mapper';

describe('school mapper', () => {
  it('maps a well-formed payload to a domain school', () => {
    const school = toSchool({ id: 's1', name: 'EMEF', address: 'Rua', classesCount: 2 });
    expect(school).toEqual({ id: 's1', name: 'EMEF', address: 'Rua', classesCount: 2 });
  });

  it('throws when the payload is missing required fields', () => {
    expect(() => toSchool({ id: 's1', name: 'EMEF' })).toThrow();
  });

  it('maps a list of schools', () => {
    const list = toSchoolList([{ id: 's1', name: 'A', address: 'B', classesCount: 0 }]);
    expect(list).toHaveLength(1);
  });
});
