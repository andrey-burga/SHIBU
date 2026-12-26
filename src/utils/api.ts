import type { CarouselProject, FormatId } from '../types/shibui';

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  plan: 'free' | 'pro';
  role: 'user' | 'admin';
  created_at: string;
}

export interface CloudProjectRecord {
  id: string;
  user_id: string;
  title: string;
  format: FormatId;
  data: CarouselProject;
  thumbnail_url: string | null;
  updated_at: string;
  created_at: string;
}

export interface UploadResult {
  url: string;
  public_id: string;
}

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');

function buildUrl(path: string): string {
  return `${API_BASE}${path.startsWith('/') ? path : `/${path}`}`;
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  if (init.body && !(init.body instanceof FormData) && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const response = await fetch(buildUrl(path), {
    ...init,
    headers,
    credentials: 'include',
  });

  const contentType = response.headers.get('content-type') || '';
  const payload = contentType.includes('application/json')
    ? await response.json().catch(() => null)
    : null;

  if (!response.ok) {
    const message =
      (payload && typeof payload.error === 'string' && payload.error) ||
      `Error de servidor (${response.status})`;
    throw new ApiError(message, response.status);
  }

  return payload as T;
}

/**
 * Checks the active session without throwing console noise on 401 or unreachable dev backends.
 */
export async function getMe(): Promise<AuthUser | null> {
  try {
    const response = await fetch(buildUrl('/api/auth/me'), {
      method: 'GET',
      credentials: 'include',
    });
    if (!response.ok) return null;
    const data = (await response.json().catch(() => null)) as { user?: AuthUser } | null;
    return data?.user || null;
  } catch {
    return null;
  }
}

export async function login(email: string, password: string): Promise<AuthUser> {
  const data = await request<{ user: AuthUser }>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
  return data.user;
}

export async function register(
  name: string,
  email: string,
  password: string
): Promise<AuthUser> {
  const data = await request<{ user: AuthUser }>('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name, email, password, plan: 'pro' }),
  });
  return data.user;
}

export async function logout(): Promise<void> {
  await request<{ ok: boolean }>('/api/auth/logout', {
    method: 'POST',
  });
}

export async function listProjects(): Promise<CloudProjectRecord[]> {
  const data = await request<{ projects: CloudProjectRecord[] }>('/api/projects', {
    method: 'GET',
  });
  return data.projects || [];
}

export async function createProject(input: {
  title: string;
  format: FormatId;
  data: CarouselProject;
  thumbnail_url?: string | null;
}): Promise<CloudProjectRecord> {
  const data = await request<{ project: CloudProjectRecord }>('/api/projects', {
    method: 'POST',
    body: JSON.stringify(input),
  });
  return data.project;
}

export async function updateProject(
  id: string,
  input: {
    title?: string;
    format?: FormatId;
    data?: CarouselProject;
    thumbnail_url?: string | null;
  }
): Promise<CloudProjectRecord> {
  const data = await request<{ project: CloudProjectRecord }>(
    `/api/projects/${encodeURIComponent(id)}`,
    {
      method: 'PUT',
      body: JSON.stringify(input),
    }
  );
  return data.project;
}

export async function deleteProject(id: string): Promise<void> {
  await request<{ ok: boolean }>(`/api/projects/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}

export async function uploadImage(file: File): Promise<UploadResult> {
  const formData = new FormData();
  formData.append('file', file);
  return request<UploadResult>('/api/upload', {
    method: 'POST',
    body: formData,
  });
}
