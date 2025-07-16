#!/bin/sh

# 기본값 설정 (상대 경로 사용)
export API_ENDPOINT=${API_ENDPOINT:-""}

# nginx 설정 파일에서 환경 변수 치환 (모든 nginx 관련 변수들)
envsubst '${API_ENDPOINT}' < /etc/nginx/conf.d/default.conf > /tmp/nginx.conf
mv /tmp/nginx.conf /etc/nginx/conf.d/default.conf

# 생성된 설정 확인 (디버깅용)
echo "Generated nginx config:"
cat /etc/nginx/conf.d/default.conf | head -15

# nginx 시작
exec nginx -g "daemon off;" 