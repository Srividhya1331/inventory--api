import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

const prisma = new PrismaClient();

@Injectable()
export class ProductsService {
  async findAll(search?: string, category?: string) {
    return prisma.product.findMany({
      where: {
        AND: [
          search ? { name: { contains: search } } : {},
          category ? { category } : {},
        ],
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number) {
    const product = await prisma.product.findUnique({ where: { id } });
    if (!product) throw new NotFoundException(`Product #${id} not found`);
    return product;
  }

  async create(dto: CreateProductDto) {
    return prisma.product.create({ data: dto });
  }

  async update(id: number, dto: UpdateProductDto) {
    await this.findOne(id);
    return prisma.product.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    await this.findOne(id);
    return prisma.product.delete({ where: { id } });
  }

  async getStats() {
    const products = await prisma.product.findMany();
    const total = products.length;
    const totalValue = products.reduce((sum, p) => sum + p.price * p.quantity, 0);
    const lowStock = products.filter((p) => p.quantity < 10).length;
    const categories = [...new Set(products.map((p) => p.category))].length;
    return { total, totalValue, lowStock, categories };
  }
}