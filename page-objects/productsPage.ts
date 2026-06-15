import{test,expect, Page} from "@playwright/test"

export class ProductsPage{
    private readonly page: Page

    constructor(page:Page){
        this.page = page
    }
    
    async addProduct(productName : string){
        const productCard = await this.page.locator('.inventory_item_description').filter({hasText:productName})
        await productCard.getByRole('button', {name:'Add to cart'}).click()
        
    }

}