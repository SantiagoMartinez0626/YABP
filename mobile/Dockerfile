FROM node:18

RUN apt-get update && apt-get install -y \
  watchman \
  git \
  && rm -rf /var/lib/apt/lists/*

WORKDIR /app

RUN npm install -g expo-cli

EXPOSE 19000 19001 19002

CMD [ "bash" ]
