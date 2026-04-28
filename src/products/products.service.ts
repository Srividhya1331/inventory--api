import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

const prisma = new PrismaClient();

@Injectable()
export class ProductsService {
  async create(createProductDto: CreateProductDto) {
    return prisma.product.create({ data: createProductDto });
  }

  async findAll() {
    return prisma.product.findMany();
  }

  async findOne(id: number) {
    return prisma.product.findUnique({ where: { id } });
  }

  async update(id: number, updateProductDto: UpdateProductDto) {
    return prisma.product.update({ where: { id }, data: updateProductDto });
  }

  async remove(id: number) {
    return prisma.product.delete({ where: { id } });
  }
}