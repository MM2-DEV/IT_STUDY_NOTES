---
description: React notes on Pagination and Infinite Scrolling.
updated: 2026-11-24
layout: concepts
---

### Pagination and Infinite Scrolling {#pagination-and-infinite-scrolling-2}

**For pagination, keep the page number (ideally in the URL), request one page from the server (`?page=2&limit=20`, or a cursor) and show the total and page controls; for infinite scrolling, place a sentinel element after the list, watch it with `IntersectionObserver`, and load the next page when it becomes visible, appending the results.**

1. **Offset pagination** (`page`, `limit`) is simple; **cursor pagination** (`after=lastId`) is more reliable for data that changes while you browse.
2. Keep `page` in the query string so that the Back button and shared links work.
3. **Infinite scroll:** guard against loading the same page twice (`isFetching`), stop when there is no next page, and virtualise if the list becomes very long. TanStack Query's `useInfiniteQuery` and RTK Query's infinite queries handle the paging state.
4. Show a loading indicator and keep the previous page visible while the next one loads.

## Interview Questions {#interview-questions}

#### How do you implement pagination and infinite scrolling?

**For pagination, keep the page number (ideally in the URL), request one page from the server (`?page=2&limit=20`, or a cursor) and show the total and page controls; for infinite scrolling, place a sentinel element after the list, watch it with `IntersectionObserver`, and load the next page when it becomes visible, appending the results.**

Explained above: [Pagination and Infinite Scrolling](#pagination-and-infinite-scrolling-2)

## References {#references}

- [Intersection Observer API](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API) — MDN Web Docs, accessed 2026-11-24
- [reactjs-interview-questions](https://github.com/sudheerj/reactjs-interview-questions) — GitHub, sudheerj, accessed 2026-11-24
