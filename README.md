# SIS 6 — TaskFlow: Vue Authorization System

This project **extends the SIS 5 Task Management Application** (Vue 3, Pinia, Ant Design Vue, composables). It adds a client-side **demo authorization flow** for the SIS 6 assignment.

## Run the project

```bash
npm install
npm run dev
```

To verify the production build: `npm run build`.

## Demo credentials

- **Email:** `student@taskflow.com`
- **Password:** `Vue12345!`

These values are intentionally visible in the source and on the login page for classroom demonstration only. **Do not use real passwords.** The browser generates an opaque demo token; **there is no API, signed JWT, backend verification, or real access control**. In a real app a backend would validate credentials, issue and verify tokens, and protect API endpoints.

## SIS 6 criteria mapping

| Requirement | Where implemented |
| --- | --- |
| Integrate authorization into **previous SIS 5** | Existing Dashboard, Tasks, About, task store and composable retained |
| Token stored in localStorage | `src/stores/auth.js`: `TOKEN_KEY`, `login()`, `readStored()` |
| Separate auth store | `src/stores/auth.js`: `defineStore('auth', ...)` |
| Login and logout methods | `src/stores/auth.js`: `login()`, `logout()` |
| Protected Vue routes | `src/router/index.js`: `meta.requiresAuth`, `router.beforeEach()` |
| Login UI and logout button | `src/views/LoginView.vue`, `src/App.vue` |

## Demonstration steps (for defense)

1. Open `/tasks` when logged out. The Vue Router guard redirects you to `/login?redirect=/tasks`.
2. Enter the demo credentials. The auth store creates a demo token and saves it in **localStorage**, then the app returns to `/tasks`.
3. Open browser DevTools → Application → Local Storage. Look for `sis6-taskflow-auth-token` and `sis6-taskflow-auth-user`.
4. Refresh. Pinia initializes from localStorage, so you stay signed in.
5. Click **Log out**: the token is removed, auth state is cleared, and you return to `/login`.
6. Try `/tasks` directly again — the route remains protected.
7. Demonstrate SIS 5 CRUD operations and filters still work.

## Lecture connections

- **Lecture 2:** Vue fundamentals, project structure and reactivity.
- **Lecture 3:** Reusable components, props and emits.
- **Lecture 4:** Reactive data and computed properties.
- **Lecture 5:** Vue Router and global navigation guards.
- **Lecture 6:** Shared state management in a Pinia store (SIS 6 explicitly requires Pinia auth store; the lecture discusses Vuex principles).
- **Lecture 7:** Project separation into views, components, stores and CRUD logic.
- **Lecture 9:** Ant Design Vue input, form, button and message components.

## Source structure

```
src/
  main.js                    # Vue, Pinia, Router, Ant Design Vue
  router/index.js            # routes + beforeEach authentication guard
  stores/pinia.js            # shared Pinia instance
  stores/auth.js             # demo login/logout + token in localStorage
  stores/tasks.js            # original SIS 5 task state and actions
  views/LoginView.vue        # login screen
  views/DashboardView.vue    # original dashboard
  views/TasksView.vue        # original task CRUD page
  views/AboutView.vue        # project information
  composables/useTaskFilters.js
  components/TaskForm.vue
  components/TaskCard.vue
  components/StatCard.vue
```

## Notes

- User-created tasks remain saved using the original SIS 5 localStorage key. They are **not separated by account** because the only sign-in is a classroom demo.
- Client-side route guards only protect **UI navigation**, not backend data. A production application needs a real authentication service.
