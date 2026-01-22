# ==========================================
# 1단계: Build 단계 (Vite 빌드)
# ==========================================
FROM node:lts-alpine as builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN CI=false npm run build

# ==========================================
# 2단계: Run 단계 (Nginx 서빙)
# ==========================================
FROM nginx:stable-alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY ./default.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]