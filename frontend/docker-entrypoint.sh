#!/bin/sh

# 기본값 설정
API_ENDPOINT=${API_ENDPOINT:-"https://api.ji24077.me"}

# nginx 설정 파일에서 환경 변수 치환
envsubst '$API_ENDPOINT' < /etc/nginx/conf.d/default.conf > /tmp/nginx.conf
mv /tmp/nginx.conf /etc/nginx/conf.d/default.conf

# nginx 시작
exec nginx -g "daemon off;" 