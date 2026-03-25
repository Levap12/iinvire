import {
    Injectable,
    NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import * as fs from 'fs';
import * as path from 'path';
import { v4 as uuidv4 } from 'uuid';
import { MediaAsset } from './entities/media-asset.entity';

@Injectable()
export class MediaService {
    private readonly uploadDir: string;

    constructor(
        @InjectRepository(MediaAsset)
        private readonly mediaRepository: Repository<MediaAsset>,
        private readonly configService: ConfigService,
    ) {
        this.uploadDir = this.configService.get<string>(
            'UPLOAD_DIR',
            './uploads',
        );
        // Ensure upload directory exists
        if (!fs.existsSync(this.uploadDir)) {
            fs.mkdirSync(this.uploadDir, { recursive: true });
        }
    }

    async findByInvitation(invitationId: string): Promise<MediaAsset[]> {
        return this.mediaRepository.find({
            where: { invitationId },
            order: { createdAt: 'DESC' },
        });
    }

    async upload(
        userId: string,
        invitationId: string,
        file: Express.Multer.File,
    ): Promise<MediaAsset> {
        const fileExt = path.extname(file.originalname);
        const fileName = `${uuidv4()}${fileExt}`;
        const filePath = path.join(this.uploadDir, invitationId, fileName);

        // Ensure invitation directory exists
        const dir = path.dirname(filePath);
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }

        // Write file to disk
        fs.writeFileSync(filePath, file.buffer);

        const asset = this.mediaRepository.create({
            userId,
            invitationId,
            filePath: filePath,
            fileName: file.originalname,
            mimeType: file.mimetype,
            sizeBytes: file.size,
        });

        return this.mediaRepository.save(asset);
    }

    async remove(id: string, userId: string): Promise<void> {
        const asset = await this.mediaRepository.findOne({
            where: { id, userId },
        });
        if (!asset) {
            throw new NotFoundException('Media asset not found');
        }

        // Delete file from disk
        if (fs.existsSync(asset.filePath)) {
            fs.unlinkSync(asset.filePath);
        }

        await this.mediaRepository.remove(asset);
    }
}
