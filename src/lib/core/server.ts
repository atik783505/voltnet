import { cookies } from "next/headers";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || '';

// Forward the better-auth session token so the API can verify the user
// and their role server-side (admin/company/driver).
const authHeaders = async (): Promise<Record<string, string>> => {
    try {
        const store = await cookies();
        const token =
            store.get("better-auth.session_token")?.value ||
            store.get("__Secure-better-auth.session_token")?.value;
        return token ? { authorization: `Bearer ${token}` } : {};
    } catch {
        return {};
    }
};

const handle = async <T>(res: Response): Promise<T> => {
    const data = await res.json().catch(() => null);
    if (!res.ok) {
        throw new Error(data?.message || `Request failed with status: ${res.status}`);
    }
    return data as T;
};

export const serverFetch = async <T = any>(path: string, _requireAuth: boolean = true): Promise<T> => {
    const res = await fetch(`${baseUrl}${path}`, {
        headers: { 'Content-Type': 'application/json', ...(await authHeaders()) },
        cache: 'no-store',
    });
    return handle<T>(res);
};

export const serverMutation = async <T = any, R = any>(
    path: string,
    data?: T,
    method: 'POST' | 'PUT' | 'PATCH' | 'DELETE' = 'POST'
): Promise<R> => {
    const res = await fetch(`${baseUrl}${path}`, {
        method,
        headers: { 'Content-Type': 'application/json', ...(await authHeaders()) },
        body: data ? JSON.stringify(data) : undefined,
    });
    return handle<R>(res);
};
