import { PublicClientApplication, type Configuration, type AccountInfo } from '@azure/msal-browser';

const msalConfig: Configuration = {
  auth: {
    clientId: import.meta.env.VITE_AZURE_CLIENT_ID,
    authority: import.meta.env.VITE_AZURE_AUTHORITY,
    redirectUri: 'http://localhost:5173'
  },
  cache: {
    cacheLocation: 'localStorage'
  }
};

export const msalInstance = new PublicClientApplication(msalConfig);

export const initializeMsal = async (): Promise<void> => {
  await msalInstance.initialize();
};

export const login = async (): Promise<void> => {
  await msalInstance.loginPopup({
    scopes: ['User.Read']
  });
};

export const logout = async (): Promise<void> => {
  await msalInstance.logoutPopup();
};

export const getUser = (): AccountInfo | null => {
  const accounts = msalInstance.getAllAccounts();
  return accounts[0] ?? null;
};

export const getToken = async (): Promise<string | null> => {
  const account = getUser();
  if (!account) return null;

  try {
    const response = await msalInstance.acquireTokenSilent({
      scopes: ['User.Read'],
      account
    });
    return response.accessToken;
  } catch {
    const response = await msalInstance.acquireTokenPopup({
      scopes: ['User.Read'],
      account
    });
    return response.accessToken;
  }
};