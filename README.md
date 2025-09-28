# MVVM_TWP
![TWP screenshot](screen.png)

This project is a Trello like frontend app developped with Vue3 and conneceted to a wordpress API.

## Functionnalities :
### Lists CRUD:

- Vizualize the WordPress Categories
- Create the WordPress Categories
- Update the WordPress Categories
- Delete the WordPress Categories

### Cards CRUD:

- Vizualize the WordPress Posts
- Create the WordPress Posts
- Update the WordPress Posts
- Delete the WordPress Posts

### Comments CRUD:

- Vizualize the WordPress Comments of a Posts
- Create the WordPress Comments of a Posts
- Update the WordPress Comments of a Posts
- Delete the WordPress Comments of a Posts



## Project Setup

```sh
cd MVVM_TWP
```
#### Configure environment variables after generating API key

Create a .env file to setup your environment

```sh
cp .env .env.example
```

Install JWT authentication extension in your Wordpress application and follow configuration steps

![JWT extension screenshot](jwt.png)

To install dependencies, run :
```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```

### Run Unit Tests with [Vitest](https://vitest.dev/)

```sh
npm run test:unit
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```

Made by TeamWP:

- [Ariel AHOGNISSE](https://github.com/arielcarmen)
- [Esperance AHOUISSOU](https://github.com/Bai-ce)
- [Orlando DODAHO](https://github.com/Orney2009)
