// Domain model for authentication. The mock backend issues an opaque token and
// a minimal user profile; the app only needs the profile to greet the user.
export interface AuthUser {
  id: string;
  name: string;
  email: string;
}

export interface Session {
  token: string;
  user: AuthUser;
}

// Fields the user fills in on the login screen.
export interface Credentials {
  email: string;
  password: string;
}
