import {
    Controller,
    Get,
    Post,
    Body,
    Param,
    Patch,
    Delete,
} from '@nestjs/common';
import { TemplatesService } from './templates.service';
import { CreateTemplateDto } from './dto/create-template.dto';

@Controller('templates')
export class TemplatesController {
    constructor(private readonly templatesService: TemplatesService) { }

    @Get()
    findAll() {
        return this.templatesService.findAll();
    }

    @Get(':slug')
    findBySlug(@Param('slug') slug: string) {
        return this.templatesService.findBySlug(slug);
    }

    @Post()
    create(@Body() dto: CreateTemplateDto) {
        return this.templatesService.create(dto);
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() dto: Partial<CreateTemplateDto>) {
        return this.templatesService.update(id, dto);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.templatesService.remove(id);
    }
}
