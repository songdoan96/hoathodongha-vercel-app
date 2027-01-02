import { Injectable } from '@nestjs/common';
import { endOfMonth, startOfMonth } from 'date-fns';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOvertimesDto, UpdateOvertimesDto } from './overtimes.dto';

@Injectable()
export class OvertimesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(month: string) {
    return await this.prisma.overtime.findMany({
      where: {
        createdAt: {
          gte: startOfMonth(month),
          lte: endOfMonth(month),
        },
      },
      orderBy: [{ id: 'desc' }],
    });
  }

  async securityFindAll() {
    return await this.prisma.overtime.findMany({
      // where: {
      //   denngay: {
      //     gte: new Date(),
      //   },
      // },
      orderBy: [{ status: 'desc' }, { denngay: 'desc' }],
    });
  }
  async findOne(id: string) {
    return await this.prisma.overtime.findFirst({ where: { id } });
  }

  async create(data: CreateOvertimesDto) {
    return await this.prisma.overtime.create({
      data: {
        ...data,
        tungay: new Date(data.tungay),
        denngay: new Date(data.denngay),
      },
    });
  }

  // async update(id: string, data: any) {
  //   return await this.prisma.overtime.update({
  //     where: { id },
  //     data: {
  //       ...data,
  //       tungay: new Date(data.tungay),
  //       denngay: new Date(data.denngay),
  //     },
  //   });
  // }
  async update(id: string, data: any) {
    return await this.prisma.overtime.update({
      where: { id },
      data,
    });
  }

  async remove(id: string) {
    return await this.prisma.overtime.delete({ where: { id } });
  }
}
