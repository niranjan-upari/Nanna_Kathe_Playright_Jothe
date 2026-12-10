class DashboardPage{

    constructor(page){

        this.products = page.locator(".card-body");
        this.productsText = page.locator(".card-body b");
        this.cart = page.locator("[routerlink*='cart']")
    }

    async searchProductAddCart(productName){
          
            const items= await this.productsText.allTextContents()
            console.log("Products", items)
                   
            const products = this.products;
            const count =await products.count()
            for(let i=0; i<count; i++){
                if(await this.products.nth(i).locator("b").textContent() === productName){
                    await this.products.nth(i).locator("text= Add To Cart").click() // add to cart
                    break;
                }
            }

    }

    async navigateToCart(){
        await this.cart.click()
        //await this.page.locator("div li").last()
    }
}
module.exports={DashboardPage}