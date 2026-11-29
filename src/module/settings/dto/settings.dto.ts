import { IsBoolean } from 'class-validator';

export class UpdateParentAccessDto {
  @IsBoolean()
  parentApprovalRequired!: boolean;
}