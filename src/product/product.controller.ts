import { Body, Controller, Get, HttpCode, Param, Post, Put } from "@nestjs/common";
import { ProductService } from './product.service';

@Controller()
export class ProductController {
    constructor(private readonly ProductService: ProductService) { }
    @HttpCode(200)
    @Get("get_all_products")
    getAllItems() {
        return this.ProductService.getAllItems()
    }

    @HttpCode(201)
    @Post("add_product")
    addItem(@Body() data: any) {
        return this.ProductService.addItem(data)
    }

    @HttpCode(200)
    @Get(":id")
    getOneProduct(@Param("id") id: number) {
        return this.ProductService.getOneProduct(id)
    }

    @HttpCode(200)
    @Put(":id")
    updateProduct(@Body() data: any, @Param("id") id: number) {
        return this.ProductService.updateProduct(data, id)
    }

    @HttpCode(200)
    @Put(":id")
    deleteProduct(@Param("id") id: number) {
        return this.ProductService.deleteProduct(id)
    }
}