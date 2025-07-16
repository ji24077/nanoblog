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
  apiEndpoint: window.__env__?.apiEndpoint || '', // 빈 문자열로 변경하여 상대 경로 사용
};
