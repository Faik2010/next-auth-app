// lib/config.ts
interface Auth0Config {
  domain: string;
  clientId: string;
  issuerBaseUrl: string;
  logoutUrl: string;
}

const getAuth0Config = (): Auth0Config => {
  const domain = process.env.NEXT_PUBLIC_AUTH0_DOMAIN;
  const clientId = process.env.NEXT_PUBLIC_AUTH0_CLIENT_ID;
  const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000';
  
  if (!domain || !clientId) {
    throw new Error('Auth0 configuration is incomplete. Please check your environment variables.');
  }

  return {
    domain,
    clientId,
    issuerBaseUrl: `https://${domain}`,
    logoutUrl: `https://${domain}/v2/logout?client_id=${clientId}&returnTo=${baseUrl}/auth/signin?postLogout=true`
  };
};

export const auth0Config = getAuth0Config();
export const { domain: AUTH0_DOMAIN, clientId: AUTH0_CLIENT_ID, logoutUrl: AUTH0_LOGOUT_URL } = auth0Config;
