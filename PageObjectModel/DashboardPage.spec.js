class DashboardPage{

   constructor(page)
{
    this.page = page;
    this.products = page.locator(".card-body");
    this.productsText = page.locator(".card-body b");
    this.cart =page.getByRole("listitem").getByRole('button',{name:"Cart"});
    this.orders = page.locator("button[routerlink*='myorders']");

}

async searchProductAddCart(productName)
{
   
     await this.page.locator(".card-body").filter({ hasText: productName })
   .getByRole("button",{name:"Add to Cart"}).click();
}

async navigateToOrders()
{
    await this.orders.click();
}


async navigateToCart()
{   console.log("enter ");
    await this.cart.waitFor();
    await this.page.waitForTimeout(3000);
    await this.cart.click();
}
}
module.exports={DashboardPage}