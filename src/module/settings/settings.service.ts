import { Injectable } from '@nestjs/common';
import { ParentLinkStatus } from '@prisma/client';
import { PrismaService } from 'src/core/prisma/prisma.service';

@Injectable()
export class SettingsService {
  constructor(private readonly prisma: PrismaService) {}

  private async get() {
    return this.prisma.siteSetting.upsert({
      where: { id: 'main' },
      create: { id: 'main' },
      update: {},
    });
  }

  async isParentApprovalRequired(): Promise<boolean> {
    return (await this.get()).parentApprovalRequired;
  }

  async getParentAccess() {
    return { parentApprovalRequired: await this.isParentApprovalRequired() };
  }

  async setParentAccess(required: boolean) {
    const setting = await this.prisma.siteSetting.upsert({
      where: { id: 'main' },
      create: { id: 'main', parentApprovalRequired: required },
      update: { parentApprovalRequired: required },
    });

    // Ruxsat o'chirilsa, kutilayotgan so'rovlar avtomatik tasdiqlanadi
    let autoApproved = 0;
    if (!required) {
      const res = await this.prisma.parentStudent.updateMany({
        where: { status: ParentLinkStatus.PENDING },
        data: { status: ParentLinkStatus.APPROVED, approvedAt: new Date() },
      });
      autoApproved = res.count;
    }
    return { parentApprovalRequired: setting.parentApprovalRequired, autoApproved };
  }
}
