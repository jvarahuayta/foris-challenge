const API_BASE_URL = import.meta.env.VITE_AUTH_API_URL ?? "http://localhost:4001";

export type LoginRequest = {
  username: string;
  password: string;
};

export type LoginResponse = {
  token: string;
};

export type MeResponse = {
  username: string;
};

export class AuthError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "AuthError";
    this.status = status;
  }
}

const parseError = async (response: Response): Promise<AuthError> => {
  let message = "Error desconocido";
  try {
    const data = (await response.json()) as { error?: string };
    if (data.error) message = data.error;
  } catch {
    // ignore parse errors
  }
  return new AuthError(message, response.status);
};

export const authApi = {
  login: async (payload: LoginRequest): Promise<LoginResponse> => {
    const response = await fetch(`${API_BASE_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw await parseError(response);
    }

    return (await response.json()) as LoginResponse;
  },

  me: async (token: string): Promise<MeResponse> => {
    const response = await fetch(`${API_BASE_URL}/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!response.ok) {
      throw await parseError(response);
    }

    return (await response.json()) as MeResponse;
  },
};
