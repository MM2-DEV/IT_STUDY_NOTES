---
description: TypeScript notes on Typing Data from APIs: Typing API Responses, Nullable API Responses, Sharing Types Between Frontend and Backend.
updated: 2026-11-24
layout: concepts
---

### Typing API Responses {#typing-api-responses}

**Describe the expected response with a type, but do not just cast `await res.json()` (which is `any`) to it — check the data at runtime with a type guard (or a schema-validation library) before using it, so that a wrong response fails loudly at the boundary instead of crashing somewhere later.**

```ts tab
interface User {
  id: number;
  name: string;
  email: string | null;
}

function isUser(data: unknown): data is User {            // runtime check + type narrowing
  return (
    typeof data === "object" &&
    data !== null &&
    "id" in data &&
    typeof data.id === "number" &&
    "name" in data &&
    typeof data.name === "string" &&
    "email" in data &&
    (data.email === null || typeof data.email === "string")
  );
}
async function getJson<T>(load: () => Promise<unknown>, guard: (d: unknown) => d is T): Promise<T> {
  const data = await load();                               // in real code: (await fetch(url)).json()
  if (!guard(data)) throw new Error("Unexpected API response");
  return data;                                              // typed as T
}
getJson(async () => ({ id: 1, name: "Rahim", email: null }), isUser).then((u) => {
  console.log(u.name, u.email ?? "no email");
});
getJson(async () => ({ id: "1", name: "Rahim" }), isUser).catch((e) => {
  console.log((e as Error).message);
});
```

```text tab=Output
Rahim no email
Unexpected API response
```

### Nullable API Responses {#nullable-api-responses}

**Model the possibility of missing data in the type — `User | null`, optional fields (`?`) or `.nullable()` in the schema — and let `strictNullChecks` force every caller to handle it, using narrowing (`if (!user) …`), optional chaining (`?.`), nullish coalescing (`??`) and `notFound()` in Next.js.**

1. **Make it explicit:** a "find" function returns `Promise<User | null>`; a field that the API may omit is optional.
2. **Handle it once, early:** check at the top of the component or function and return early (`if (!user) return <EmptyState />` or `notFound()`), so that the rest of the code works with a non-null type.
3. **Defaults for display:** `user.phone ?? "Not provided"`, `order.items?.length ?? 0`.

### Sharing Types Between Frontend and Backend {#sharing-types-between-frontend-and-backend}

**Use one source of truth for the API contract and generate or share the types from it: with a TypeScript backend, put shared types or Zod schemas in a shared package of a monorepo; with a backend in another language (such as Django or FastAPI), generate TypeScript types from the backend's OpenAPI schema, so that the front end is updated whenever the API changes.**

**Best practice:** generate types in CI and fail the build when the front end no longer matches the API; still validate responses at runtime for critical data, because a deployed backend can change before the front end is rebuilt.

## Interview Questions {#interview-questions}

#### How do you type API responses?

**Describe the expected response with a type, but do not just cast `await res.json()` (which is `any`) to it — check the data at runtime with a type guard (or a schema-validation library) before using it, so that a wrong response fails loudly at the boundary instead of crashing somewhere later.**

Explained above: [Typing API Responses](#typing-api-responses)

#### How do you handle nullable API responses?

**Model the possibility of missing data in the type — `User | null`, optional fields (`?`) or `.nullable()` in the schema — and let `strictNullChecks` force every caller to handle it, using narrowing (`if (!user) …`), optional chaining (`?.`), nullish coalescing (`??`) and `notFound()` in Next.js.**

Explained above: [Nullable API Responses](#nullable-api-responses)

#### How do you share types between the frontend and a backend API?

**Use one source of truth for the API contract and generate or share the types from it: with a TypeScript backend, put shared types or Zod schemas in a shared package of a monorepo; with a backend in another language (such as Django or FastAPI), generate TypeScript types from the backend's OpenAPI schema, so that the front end is updated whenever the API changes.**

Explained above: [Sharing Types Between Frontend and Backend](#sharing-types-between-frontend-and-backend)

## References {#references}

- [openapi-typescript](https://openapi-ts.dev/) — openapi-typescript documentation, accessed 2026-11-23
- [drf-spectacular](https://drf-spectacular.readthedocs.io/) — drf-spectacular documentation, accessed 2026-11-23
- [TypeScript Interview Questions](https://www.geeksforgeeks.org/typescript/typescript-interview-questions/) — GeeksforGeeks, accessed 2026-11-23
- [typescript-interview-questions](https://github.com/aershov24/typescript-interview-questions) — GitHub, aershov24, accessed 2026-11-23
