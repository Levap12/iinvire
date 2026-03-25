import {
    Controller,
    Get,
    Post,
    Delete,
    Param,
    UseGuards,
    Request,
    UseInterceptors,
    UploadedFile,
    ParseFilePipe,
    MaxFileSizeValidator,
    FileTypeValidator,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { MediaService } from './media.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('media')
@UseGuards(JwtAuthGuard)
export class MediaController {
    constructor(private readonly mediaService: MediaService) { }

    @Get(':invitationId')
    findByInvitation(@Param('invitationId') invitationId: string) {
        return this.mediaService.findByInvitation(invitationId);
    }

    @Post('upload/:invitationId')
    @UseInterceptors(FileInterceptor('file'))
    upload(
        @UploadedFile(
            new ParseFilePipe({
                validators: [
                    new MaxFileSizeValidator({ maxSize: 10 * 1024 * 1024 }), // 10MB
                    new FileTypeValidator({ fileType: /(image|video)\/.+/ }),
                ],
            }),
        )
        file: Express.Multer.File,
        @Param('invitationId') invitationId: string,
        @Request() req: { user: { id: string } },
    ) {
        return this.mediaService.upload(req.user.id, invitationId, file);
    }

    @Delete(':id')
    remove(
        @Param('id') id: string,
        @Request() req: { user: { id: string } },
    ) {
        return this.mediaService.remove(id, req.user.id);
    }
}
