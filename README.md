# Simple User Profile App

## Tech Stack
- React Native
- Expo
- Typescript


## What it does

- Browse a list of users
- Search users by name, email, or phone number
- View user details
- Add new users with validation

## Project Structure

- `app/(tabs)/index.tsx`: user list and search screen
- `app/users/add.tsx`: add-user form
- `app/users/[id].tsx`: user detail screen
- `components/users/`: shared user UI pieces like cards, form fields, toolbar, and role selector
- `data/users.ts`: local storage helpers, loading, saving, and duplicate checks
- `data/mock.ts`: starter user data
- `types/User.ts`: user types and role list

## Run it

```bash
npm install
npm run web
```

The web command starts the app in the browser.
