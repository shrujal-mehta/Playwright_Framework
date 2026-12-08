const {test,expect} = require('@playwright/test')

test("My First Test",async({page})=>{
   await expect(12).toBe(12);
})

test.skip("My Second Test",async({page})=>{
    await expect(12).toBe(11);
})

test("My Third Test",async({page})=>{
    await expect(2.1).toBe(2.1);
})

test("My Fourth Test",async({page})=>{
    await expect("Shrujal Mehta").toContain("Shrujal");
    await expect(false).toBeFalsy();
})

test("My Fifth Test",async({page})=>{
    await expect(true).toBeTruthy();
})

test("My Sixth Test",async({page})=>{
    await expect("Shrujal Mehta".includes("Shrujal")).toBeTruthy();
})

// test.only("My Fourth Test",async({page})=>{
//     expect("Shrujal Mehta").toContain("Shrujal1");
    // expect(true).toBeTruthy();
    // expect(false).toBefalse();
// })
// test.skip("My Second Test",async({page})=>{
//     expect(12).toBe(11);
// })