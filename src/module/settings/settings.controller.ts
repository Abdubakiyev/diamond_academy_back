import { Body, Controller, Get, Put, UseGuards } from '@nestjs/common';
import { Role } from '@prisma/client';
import { JwtGuard, Roles, RolesGuard } from '../../common/guards';
import { SettingsService } from './settings.service';
import { UpdateParentAccessDto } from './dto/settings.dto';

@Controller('settings')
@UseGuards(JwtGuard, RolesGuard)
export class SettingsController {
  constructor(private readonly service: SettingsService) {}

  // Hamma kirgan foydalanuvchi (ota-ona ham) holatni ko'ra oladi
  @Get('parent-access')
  get() {
    return this.service.getParentAccess();
  }

  @Put('parent-access')
  @Roles(Role.ADMIN)
  update(@Body() dto: UpdateParentAccessDto) {
    return this.service.setParentAccess(dto.parentApprovalRequired);
  }
}
