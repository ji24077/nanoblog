// 런타임에 환경 변수에서 API 엔드포인트를 가져옴
declare global {
  interface Window {
    __env__: {
      apiEndpoint: string;
    };
  }
}

export const environment = {
  production: true,
  apiEndpoint: window.__env__?.apiEndpoint || 'http://localhost:3000',
};
