import {
    IsString,
    IsOptional,
    IsBoolean,
    IsArray,
} from 'class-validator';

export class CreateTemplateDto {
    @IsString()
    name: string;

    @IsString()
    slug: string;

    @IsString()
    @IsOptional()
    description?: string;

    @IsString()
    @IsOptional()
    previewImageUrl?: string;

    @IsArray()
    @IsOptional()
    blocksSchema?: Record<string, any>[];

    @IsBoolean()
    @IsOptional()
    isPremium?: boolean;
}
