import { IsString, IsOptional, IsArray, IsBoolean } from 'class-validator';

export class CreateInvitationDto {
    @IsString()
    templateId: string;

    @IsString()
    title: string;

    @IsString()
    @IsOptional()
    publicSlug?: string;
}

export class UpdateInvitationDto {
    @IsString()
    @IsOptional()
    title?: string;

    @IsArray()
    @IsOptional()
    blocks?: Record<string, any>[];

    @IsOptional()
    settings?: Record<string, any>;

    @IsBoolean()
    @IsOptional()
    isPublished?: boolean;
}
