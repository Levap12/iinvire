import {
    Injectable,
    NotFoundException,
    ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { v4 as uuidv4 } from 'uuid';
import { Invitation } from './entities/invitation.entity';
import { CreateInvitationDto, UpdateInvitationDto } from './dto/invitation.dto';
import { TemplatesService } from '../templates/templates.service';

@Injectable()
export class InvitationsService {
    constructor(
        @InjectRepository(Invitation)
        private readonly invitationsRepository: Repository<Invitation>,
        private readonly templatesService: TemplatesService,
    ) { }

    async findAllByUser(userId: string): Promise<Invitation[]> {
        return this.invitationsRepository.find({
            where: { userId },
            order: { createdAt: 'DESC' },
            relations: ['template'],
        });
    }

    async findById(id: string, userId: string): Promise<Invitation> {
        const invitation = await this.invitationsRepository.findOne({
            where: { id },
            relations: ['template', 'mediaAssets'],
        });
        if (!invitation) {
            throw new NotFoundException('Invitation not found');
        }
        if (invitation.userId !== userId) {
            throw new ForbiddenException('Access denied');
        }
        return invitation;
    }

    async findByPublicSlug(publicSlug: string): Promise<Invitation> {
        const invitation = await this.invitationsRepository.findOne({
            where: { publicSlug, isPublished: true },
            relations: ['template', 'mediaAssets'],
        });
        if (!invitation) {
            throw new NotFoundException('Invitation not found');
        }
        return invitation;
    }

    async create(
        userId: string,
        dto: CreateInvitationDto,
    ): Promise<Invitation> {
        // Verify template exists
        const template = await this.templatesService.findById(dto.templateId);

        // Generate slug if not provided
        const publicSlug =
            dto.publicSlug || this.generateSlug(dto.title);

        const invitation = this.invitationsRepository.create({
            userId,
            templateId: dto.templateId,
            publicSlug,
            title: dto.title,
            blocks: template.blocksSchema, // Copy template blocks as starting point
            settings: {},
        });

        return this.invitationsRepository.save(invitation);
    }

    async update(
        id: string,
        userId: string,
        dto: UpdateInvitationDto,
    ): Promise<Invitation> {
        const invitation = await this.findById(id, userId);

        if (dto.title !== undefined) invitation.title = dto.title;
        if (dto.blocks !== undefined) invitation.blocks = dto.blocks;
        if (dto.settings !== undefined) invitation.settings = dto.settings;
        if (dto.isPublished !== undefined) invitation.isPublished = dto.isPublished;

        return this.invitationsRepository.save(invitation);
    }

    async remove(id: string, userId: string): Promise<void> {
        const invitation = await this.findById(id, userId);
        await this.invitationsRepository.remove(invitation);
    }

    private generateSlug(title: string): string {
        const base = title
            .toLowerCase()
            .replace(/[^a-zа-яё0-9\s-]/gi, '')
            .replace(/\s+/g, '-')
            .substring(0, 50);
        const suffix = uuidv4().substring(0, 8);
        return `${base}-${suffix}`;
    }
}
