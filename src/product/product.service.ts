import { Injectable, NotFoundException } from "@nestjs/common";
import { title } from "process";

@Injectable()
export class ProductService {
    private items: any = [
        {
            id: 1,
            title: "a"
        },
        {
            id: 2,
            title: "b"
        }
    ]

    async getAllItems() {
        return this.items
    }

    async addItem(data: any) {
        this.items.push(data)
    }

    async getOneProduct(id: number) {
        const foundedItem = this.items.find((item) => item.id === +id)
        if (!foundedItem) throw new NotFoundException("Item not found")
        return foundedItem
    }

    async updateProduct(data: any, id: number) {
        const foundedItem = this.items.findIndex((item) => item.id === +id)

        if (foundedItem === -1) throw new NotFoundException("Item not found")

        this.items[foundedItem] = data
        return { message: "updated" }
    }

    async deleteProduct(id: number) {
        const foundedItem = this.items.findIndex((item) => item.id === +id)

        if (foundedItem === -1) throw new NotFoundException("Item not found")

        this.items.splice(foundedItem, 1)      
            return { message: "delete" }
    }
}