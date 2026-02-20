import test, { expect } from "@playwright/test";

test.skip('login', async ({page})=>{
    
    const products=page.locator(".card-body");
    const productName='ZARA COAT 3';
    const email="hangi@example.com";
    
    await page.goto("https://rahulshettyacademy.com/client");

    await page.getByPlaceholder("email@example.com").fill(email);
    await page.getByPlaceholder("enter your passsword").fill("Learning@830$3mK2");
    await page.getByRole("button",{name:'Login'}).click();

    await page.locator(".card-body b").first().waitFor();
    // const titles=await page.locator(".card-body b").allTextContents();

    await page.locator(".card-body").filter({hasText:productName}).getByRole("button",{name:"Add To Cart"}).click();

    await page.getByRole("listitem").getByRole('button',{name: "Cart"}).click();
    await page.locator("div[class='cart'] li").first().waitFor();
    await expect(page.getByText(productName)).toBeVisible();
    await page.getByRole("button",{name:"Checkout"}).click();

    await page.getByPlaceholder("Select Country").pressSequentially("ind",{delay:150});
    await page.getByRole("button",{name:"Ind"}).nth(1).click();

    await page.getByText("PLACE ORDER").click();
    await expect(page.getByText("Thankyou")).toBeVisible();

    // await page.pause();
    const orders=page.locator(".em-spacer-1 .ng-star-inserted");
    await expect(orders).toHaveCount(1);
    const orderCount=await orders.count();
    let id;

    for(let i=0;i<orderCount;i++){

        id=await orders.textContent();
        id=id.replaceAll("|","");
        id=id.trim();
        console.log(id);
    }

    await page.locator("li [routerlink*='/myorders']").click();

    const rows=page.locator("tbody .ng-star-inserted");
    await rows.last().waitFor();
    const idCount=await rows.count();
    console.log(idCount);

    for(let i=0;i<idCount;i++){

        if(await rows.locator("th").nth(i).textContent()===id){

            await rows.locator("button").first().click();
            break;
        }
    }

    const text=await page.locator("small + div").textContent()

    expect(text.includes(id)).toBeTruthy();
})