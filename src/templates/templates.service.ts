import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Template } from './entities/template.entity';
import { CreateTemplateDto } from './dto/create-template.dto';

@Injectable()
export class TemplatesService {
    constructor(
        @InjectRepository(Template)
        private readonly templatesRepository: Repository<Template>,
    ) { }

    async findAll(): Promise<Template[]> {
        return this.templatesRepository.find({
            where: { isActive: true },
            order: { createdAt: 'DESC' },
        });
    }

    async findBySlug(slug: string): Promise<Template> {
        const template = await this.templatesRepository.findOne({
            where: { slug, isActive: true },
        });
        if (!template) {
            throw new NotFoundException('Template not found');
        }
        return template;
    }

    async findById(id: string): Promise<Template> {
        const template = await this.templatesRepository.findOne({
            where: { id },
        });
        if (!template) {
            throw new NotFoundException('Template not found');
        }
        return template;
    }

    async create(dto: CreateTemplateDto): Promise<Template> {
        const template = this.templatesRepository.create({
            name: dto.name,
            slug: dto.slug,
            description: dto.description || null,
            previewImageUrl: dto.previewImageUrl || null,
            blocksSchema: dto.blocksSchema || [],
            isPremium: dto.isPremium || false,
        });
        return this.templatesRepository.save(template);
    }

    async update(id: string, dto: Partial<CreateTemplateDto>): Promise<Template> {
        await this.findById(id);
        await this.templatesRepository.update(id, dto);
        return this.findById(id);
    }

    async remove(id: string): Promise<void> {
        const template = await this.findById(id);
        await this.templatesRepository.remove(template);
    }
}
