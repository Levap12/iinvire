import {
    Controller,
    Get,
    Post,
    Patch,
    Delete,
    Body,
    Param,
    UseGuards,
    Request,
} from '@nestjs/common';
import { InvitationsService } from './invitations.service';
import { CreateInvitationDto, UpdateInvitationDto } from './dto/invitation.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller()
export class InvitationsController {
    constructor(private readonly invitationsService: InvitationsService) { }

    // ===== Public route — view invitation by slug =====
    @Get('i/:publicSlug')
    findByPublicSlug(@Param('publicSlug') publicSlug: string) {
        return this.invitationsService.findByPublicSlug(publicSlug);
    }

    // ===== Protected routes =====
    @UseGuards(JwtAuthGuard)
    @Get('invitations')
    findAll(@Request() req: { user: { id: string } }) {
        return this.invitationsService.findAllByUser(req.user.id);
    }

    @UseGuards(JwtAuthGuard)
    @Get('invitations/:id')
    findOne(
        @Param('id') id: string,
        @Request() req: { user: { id: string } },
    ) {
        return this.invitationsService.findById(id, req.user.id);
    }

    @UseGuards(JwtAuthGuard)
    @Post('invitations')
    create(
        @Body() dto: CreateInvitationDto,
        @Request() req: { user: { id: string } },
    ) {
        return this.invitationsService.create(req.user.id, dto);
    }

    @UseGuards(JwtAuthGuard)
    @Patch('invitations/:id')
    update(
        @Param('id') id: string,
        @Body() dto: UpdateInvitationDto,
        @Request() req: { user: { id: string } },
    ) {
        return this.invitationsService.update(id, req.user.id, dto);
    }

    @UseGuards(JwtAuthGuard)
    @Delete('invitations/:id')
    remove(
        @Param('id') id: string,
        @Request() req: { user: { id: string } },
    ) {
        return this.invitationsService.remove(id, req.user.id);
    }
}
