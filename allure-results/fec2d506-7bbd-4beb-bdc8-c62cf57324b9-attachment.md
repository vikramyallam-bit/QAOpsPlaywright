# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: EndtoEndPO.spec.js >> End to End Scenario  ZARA COAT 3
- Location: tests\EndtoEndPO.spec.js:8:1

# Error details

```
ReferenceError: dashboardPage is not defined
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e3]:
    - navigation [ref=e5]:
      - generic [ref=e7]:
        - link "Automation Automation Practice":
          - /url: ""
          - generic [ref=e8] [cursor=pointer]:
            - heading "Automation" [level=3] [ref=e9]
            - paragraph [ref=e10]: Automation Practice
      - text: 
      - link "🎤 Meet Rahul Shetty in person — QA Career Event, Hyderabad, 30 Jan — Get your pass!" [ref=e11] [cursor=pointer]:
        - /url: /hyd-qa-summit
      - list [ref=e12]:
        - listitem [ref=e13] [cursor=pointer]:
          - button " HOME" [ref=e14]:
            - generic [ref=e15]: 
            - text: HOME
        - listitem
        - listitem [ref=e16] [cursor=pointer]:
          - button " ORDERS" [ref=e17]:
            - generic [ref=e18]: 
            - text: ORDERS
        - listitem [ref=e19] [cursor=pointer]:
          - button " Cart" [ref=e20]:
            - generic [ref=e21]: 
            - text: Cart
        - listitem [ref=e22] [cursor=pointer]:
          - button "Sign Out" [ref=e23]:
            - generic [aria-hidden] [ref=e24]: 
            - text: Sign Out
    - table [ref=e26]:
      - rowgroup [ref=e27]:
        - row [ref=e28]:
          - cell [ref=e29]:
            - table [ref=e30]:
              - rowgroup [ref=e31]:
                - row [ref=e32]:
                  - cell [ref=e33]
                - row [ref=e34]:
                  - cell [ref=e35]
                - row [ref=e36]:
                  - cell [ref=e37]
                - row [ref=e38]:
                  - cell [ref=e39]:
                    - table [ref=e40]:
                      - rowgroup [ref=e41]:
                        - row [ref=e42]:
                          - cell [ref=e43]:
                            - table [ref=e44]:
                              - rowgroup [ref=e45]:
                                - row [ref=e46]:
                                  - cell [ref=e47]:
                                    - heading "Thankyou for the order." [level=1] [ref=e48]
                                - row [ref=e49]:
                                  - cell "You can see all the Orders in Orders History Page" [ref=e50]:
                                    - text: You can see all the Orders in
                                    - generic [ref=e51] [cursor=pointer]: Orders History Page
                                - row [ref=e52]:
                                  - cell "| 6b252749e8731b3270e34476 |" [ref=e53]
                - row [ref=e55]:
                  - cell [ref=e56]
                - row [ref=e57]:
                  - cell [ref=e58]:
                    - table [ref=e59]:
                      - rowgroup [ref=e60]:
                        - row [ref=e61]:
                          - cell [ref=e62]
                        - row [ref=e64]:
                          - cell [ref=e65]:
                            - img "Queen" [ref=e66]
                          - 'cell "ZARA COAT 3 Qty: 1" [ref=e67]':
                            - generic [ref=e68]: ZARA COAT 3
                            - generic [ref=e69]: "Qty: 1"
                          - cell "$ 11500 Ready to Ship" [ref=e70]:
                            - generic [ref=e71]: $ 11500
                            - strong [ref=e73]: Ready to Ship
                        - row [ref=e74]:
                          - cell "Items in your order may ship separately. View your order for shipping updates." [ref=e75]: Items in your order may ship separately.View your order for shipping updates.
                        - row [ref=e76]:
                          - button "Click To Download Order Details in CSV" [ref=e77] [cursor=pointer]
                - row [ref=e78]:
                  - cell [ref=e79]
                - row [ref=e80]:
                  - cell [ref=e81]:
                    - table [ref=e82]:
                      - rowgroup [ref=e83]:
                        - row [ref=e84]:
                          - cell [ref=e85]
                        - row [ref=e86]:
                          - cell "Questions? We're on call." [ref=e87]
                        - row [ref=e88]:
                          - cell "Monday to Friday 9am - 9pm" [ref=e89]
                        - row [ref=e90]:
                          - cell "Saturday to Sunday 10am - 6pm" [ref=e91]
                        - row [ref=e92]:
                          - cell "dummywebsite@rahulshettyacademy.com" [ref=e93]
                        - row [ref=e94]:
                          - cell [ref=e95]
                - row [ref=e96]:
                  - cell [ref=e97]
                - row
  - generic "Order Placed Successfully" [ref=e99] [cursor=pointer]
```

# Test source

```ts
  1  | const {test,expect} = require('@playwright/test');
  2  | const{POManager} = require('../PageObjectModel/POManager.spec');
  3  | //Json-String-jsObject
  4  | const dataset=JSON.parse(JSON.stringify(require("../utils/placeordersTestData.json")));
  5  | 
  6  | for(const data of dataset)
  7  | {
  8  | test(`End to End Scenario  ${data.productName}`,async({page})=>{
  9  |      
  10 |  
  11 |     const poManager=new POManager(page);
  12 | 
  13 |     const products=await page.locator(".card-body");
  14 |     const products1=await page.locator(".card-body b");
  15 |     const email=data.username;
  16 |     const password=data.password;
  17 |     const product_Name=data.productName;
  18 | 
  19 | 
  20 |     const loginpage=poManager.getLoginPage();
  21 |     loginpage.goTo(page);
  22 |     //loginpage.goTo(page);
  23 |     loginpage.validLogin(email,password);
  24 |     await page.waitForTimeout(1000);
  25 | 
  26 |     await page.locator(".card-body b").last().waitFor();
  27 | 
  28 | 
  29 |    
  30 |     await page.waitForTimeout(3000);
  31 | 
  32 |     const Dashboard =poManager.getDashboard();
  33 |     Dashboard.searchProductAddCart(product_Name);
  34 |     await page.waitForTimeout(3000);
  35 |     Dashboard.navigateToCart();
  36 | 
  37 |     const cartPage = poManager.getCartPage();
  38 |         
  39 |         await cartPage.VerifyProductIsDisplayed(product_Name);
  40 |         await cartPage.Checkout();
  41 |     
  42 |         const ordersReviewPage = poManager.getOrdersReviewPage();
  43 |         await ordersReviewPage.searchCountryAndSelect("ind","India");
  44 |         const orderId = await ordersReviewPage.SubmitAndGetOrderId();
  45 |        console.log(orderId);
> 46 |        await dashboardPage.navigateToOrders();
     |        ^ ReferenceError: dashboardPage is not defined
  47 |        const ordersHistoryPage = poManager.getOrdersHistoryPage();
  48 |        await ordersHistoryPage.searchOrderAndSelect(orderId);
  49 |        expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();
  50 |     
  51 |     
  52 | })
  53 | }
```