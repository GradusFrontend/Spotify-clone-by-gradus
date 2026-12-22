# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh


## Вход через Spotify

Вход работает по Authorization Code + PKCE, Client Secret не нужен. В [Spotify Dashboard](https://developer.spotify.com/dashboard) в настройках приложения добавьте Redirect URI (со слешем на конце):

- `http://127.0.0.1:5173/` для локального запуска (`localhost` Spotify не принимает);
- `https://ваш-домен/` для сайта на хостинге.

`VITE_CLIENT_ID` в `.env` должен быть от этого же приложения.
