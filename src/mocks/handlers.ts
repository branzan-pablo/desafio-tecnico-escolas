import { http, HttpResponse } from 'msw';

import { DEMO_CREDENTIALS } from '@/features/auth/auth.constants';
import type { Shift } from '@/features/classes/classes.types';
import { API_BASE_URL } from '@/shared/lib/http';

import { getDatabase } from './database';

const endpoint = (path: string) => `${API_BASE_URL}${path}`;

interface SchoolBody {
  name: string;
  address: string;
}

interface ClassBody {
  schoolId: string;
  name: string;
  shift: Shift;
  schoolYear: number;
}

interface SessionBody {
  email: string;
  password: string;
}

export const handlers = [
  http.post(endpoint('/session'), async ({ request }) => {
    const body = (await request.json()) as Partial<SessionBody>;
    const email = (body.email ?? '').trim().toLowerCase();
    const password = body.password ?? '';

    if (email !== DEMO_CREDENTIALS.email || password !== DEMO_CREDENTIALS.password) {
      return HttpResponse.json({ message: 'E-mail ou senha inválidos' }, { status: 401 });
    }

    return HttpResponse.json({
      token: `mock.${Math.random().toString(36).slice(2)}`,
      user: { id: email, name: 'Secretaria de Educação', email },
    });
  }),

  http.get(endpoint('/schools'), () => {
    const db = getDatabase();
    const schools = db.listSchools().map((school) => ({
      ...school,
      classesCount: db.countClasses(school.id),
    }));
    return HttpResponse.json(schools);
  }),

  http.get(endpoint('/schools/:id'), ({ params }) => {
    const db = getDatabase();
    const school = db.findSchool(String(params.id));
    if (!school) {
      return new HttpResponse(null, { status: 404 });
    }
    return HttpResponse.json({ ...school, classesCount: db.countClasses(school.id) });
  }),

  http.post(endpoint('/schools'), async ({ request }) => {
    const db = getDatabase();
    const body = (await request.json()) as SchoolBody;
    const school = db.createSchool({ name: body.name, address: body.address });
    return HttpResponse.json({ ...school, classesCount: 0 }, { status: 201 });
  }),

  http.put(endpoint('/schools/:id'), async ({ params, request }) => {
    const db = getDatabase();
    const body = (await request.json()) as SchoolBody;
    const school = db.updateSchool(String(params.id), { name: body.name, address: body.address });
    if (!school) {
      return new HttpResponse(null, { status: 404 });
    }
    return HttpResponse.json({ ...school, classesCount: db.countClasses(school.id) });
  }),

  http.delete(endpoint('/schools/:id'), ({ params }) => {
    const db = getDatabase();
    const removed = db.deleteSchool(String(params.id));
    return new HttpResponse(null, { status: removed ? 204 : 404 });
  }),

  http.get(endpoint('/schools/:id/classes'), ({ params }) => {
    const db = getDatabase();
    return HttpResponse.json(db.listClassesBySchool(String(params.id)));
  }),

  http.get(endpoint('/classes'), ({ request }) => {
    const db = getDatabase();
    const schoolId = new URL(request.url).searchParams.get('schoolId');
    return HttpResponse.json(schoolId ? db.listClassesBySchool(schoolId) : db.listClasses());
  }),

  http.post(endpoint('/classes'), async ({ request }) => {
    const db = getDatabase();
    const body = (await request.json()) as ClassBody;
    if (!db.findSchool(body.schoolId)) {
      return HttpResponse.json({ message: 'Escola não encontrada' }, { status: 422 });
    }
    const created = db.createClass({
      schoolId: body.schoolId,
      name: body.name,
      shift: body.shift,
      schoolYear: body.schoolYear,
    });
    return HttpResponse.json(created, { status: 201 });
  }),

  http.put(endpoint('/classes/:id'), async ({ params, request }) => {
    const db = getDatabase();
    const body = (await request.json()) as Omit<ClassBody, 'schoolId'>;
    const updated = db.updateClass(String(params.id), {
      name: body.name,
      shift: body.shift,
      schoolYear: body.schoolYear,
    });
    if (!updated) {
      return new HttpResponse(null, { status: 404 });
    }
    return HttpResponse.json(updated);
  }),

  http.delete(endpoint('/classes/:id'), ({ params }) => {
    const db = getDatabase();
    const removed = db.deleteClass(String(params.id));
    return new HttpResponse(null, { status: removed ? 204 : 404 });
  }),
];
