import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    ManyToOne,
    JoinColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Invitation } from '../../invitations/entities/invitation.entity';

@Entity('media_assets')
export class MediaAsset {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: 'uuid' })
    userId: string;

    @Column({ type: 'uuid' })
    invitationId: string;

    @Column({ type: 'varchar', length: 512 })
    filePath: string;

    @Column({ type: 'varchar', length: 255 })
    fileName: string;

    @Column({ type: 'varchar', length: 100 })
    mimeType: string;

    @Column({ type: 'bigint' })
    sizeBytes: number;

    @CreateDateColumn()
    createdAt: Date;

    @ManyToOne(() => User, (user) => user.mediaAssets, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'userId' })
    user: User;

    @ManyToOne(() => Invitation, (invitation) => invitation.mediaAssets, {
        onDelete: 'CASCADE',
    })
    @JoinColumn({ name: 'invitationId' })
    invitation: Invitation;
}
