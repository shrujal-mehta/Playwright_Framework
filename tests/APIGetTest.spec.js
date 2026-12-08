import {test, expect} from "@playwright/test";
import { STATUS_CODES } from "node:http";
// const {LoginPage} = require('../pages/LoginPage.js')

test('API GET Call Testing', async ({request}) => {
  const response = await request.get("https://jsonplaceholder.typicode.com/posts/1");
  console.log(response);
  expect(response.status()).toBe(200);
  const data = await response.json();
  console.log(data);
  expect(data.id).toBe(1);
  expect(data.id).not.toBeNull();
  expect(data.title).toBe("sunt aut facere repellat provident occaecati excepturi optio reprehenderit");
});