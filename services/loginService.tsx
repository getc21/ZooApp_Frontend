export interface LoginResponse {
  userName: string
  role: string
  token: string
}

export async function loginRequest(userName: string, password: string): Promise<LoginResponse> {
  const response = await fetch("http://localhost:8080/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userName, password }),
  })

  const data = await response.json()
  if (!response.ok) {
    throw new Error(data.mensaje || "Login failed")
  }
  return data
}