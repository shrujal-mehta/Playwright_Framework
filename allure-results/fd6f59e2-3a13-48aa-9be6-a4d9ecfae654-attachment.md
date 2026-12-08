# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: APIGetTest.spec.js >> API GET Call Testing
- Location: tests/APIGetTest.spec.js:5:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "sunt autfacere repellat provident occaecati excepturi optio reprehenderit"
Received: "sunt aut facere repellat provident occaecati excepturi optio reprehenderit"
```

# Test source

```ts
  1  | import {test, expect} from "@playwright/test";
  2  | import { STATUS_CODES } from "node:http";
  3  | // const {LoginPage} = require('../pages/LoginPage.js')
  4  | 
  5  | test('API GET Call Testing', async ({request}) => {
  6  |   const response = await request.get("https://jsonplaceholder.typicode.com/posts/1");
  7  |   console.log(response);
  8  |   expect(response.status()).toBe(200);
  9  |   const data = await response.json();
  10 |   console.log(data);
  11 |   expect(data.id).toBe(1);
  12 |   expect(data.id).not.toBeNull();
> 13 |   expect(data.title).toBe("sunt autfacere repellat provident occaecati excepturi optio reprehenderit");
     |                      ^ Error: expect(received).toBe(expected) // Object.is equality
  14 | 
  15 | });
```