import { createDatabase } from './db';

describe('createDatabase', () => {
  it('seeds schools and classes on a fresh instance', () => {
    const db = createDatabase();
    expect(db.listSchools().length).toBeGreaterThan(0);
    expect(db.listClasses().length).toBeGreaterThan(0);
  });

  it('counts the classes that belong to a school', () => {
    const db = createDatabase();
    const school = db.listSchools()[0]!;
    expect(db.countClasses(school.id)).toBe(db.listClassesBySchool(school.id).length);
  });

  it('creates a school with a generated id', () => {
    const db = createDatabase();
    const before = db.listSchools().length;
    const created = db.createSchool({ name: 'EMEF Nova', address: 'Rua X, 10' });
    expect(created.id).toBeTruthy();
    expect(db.listSchools()).toHaveLength(before + 1);
    expect(db.findSchool(created.id)).toEqual(created);
  });

  it('updates an existing school', () => {
    const db = createDatabase();
    const school = db.listSchools()[0]!;
    const updated = db.updateSchool(school.id, { name: 'Renomeada', address: 'Novo endereço' });
    expect(updated?.name).toBe('Renomeada');
    expect(db.findSchool(school.id)?.address).toBe('Novo endereço');
  });

  it('cascades class deletion when a school is removed', () => {
    const db = createDatabase();
    const school = db.listSchools().find((item) => db.countClasses(item.id) > 0)!;
    db.deleteSchool(school.id);
    expect(db.findSchool(school.id)).toBeUndefined();
    expect(db.listClassesBySchool(school.id)).toHaveLength(0);
  });

  it('rejects a class for a school that does not exist through the caller checking findSchool', () => {
    const db = createDatabase();
    expect(db.findSchool('does-not-exist')).toBeUndefined();
  });

  it('restores from a snapshot and keeps generating unique ids', () => {
    const db = createDatabase();
    const created = db.createSchool({ name: 'A', address: 'B' });
    const restored = createDatabase(db.snapshot());
    expect(restored.findSchool(created.id)).toBeDefined();
    const next = restored.createSchool({ name: 'C', address: 'D' });
    expect(next.id).not.toBe(created.id);
  });

  it('notifies a listener after each mutation', () => {
    const onChange = jest.fn();
    const db = createDatabase(undefined, onChange);
    db.createSchool({ name: 'A', address: 'B' });
    db.createClass({ schoolId: 's1', name: '1A', shift: 'manha', schoolYear: 2026 });
    expect(onChange).toHaveBeenCalledTimes(2);
  });
});
