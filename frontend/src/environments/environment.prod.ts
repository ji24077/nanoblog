// Runtime API base from env (injected by deployment / env.js).
declare global {
  interface Window {
    __env__: {
      apiEndpoint: string;
    };
  }
}

export const environment = {
  production: true,
  apiEndpoint: window.__env__?.apiEndpoint || '',
};
