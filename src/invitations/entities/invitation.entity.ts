import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    ManyToOne,
    OneToMany,
    JoinColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Template } from '../../templates/entities/template.entity';
import { MediaAsset } from '../../media/entities/media-asset.entity';

@Entity('invitations')
export class Invitation {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: 'uuid' })
    userId: string;

    @Column({ type: 'uuid', nullable: true })
    templateId: string | null;

    @Column({ type: 'varchar', length: 100, unique: true })
    publicSlug: string;

    @Column({ type: 'varchar', length: 255 })
    title: string;

    @Column({ type: 'simple-json', default: '[]' })
    blocks: Record<string, any>[];

    @Column({ type: 'simple-json', default: '{}' })
    settings: Record<string, any>;

    @Column({ type: 'boolean', default: false })
    isPaid: boolean;

    @Column({ type: 'boolean', default: false })
    isPublished: boolean;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    @ManyToOne(() => User, (user) => user.invitations, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'userId' })
    user: User;

    @ManyToOne(() => Template, (template) => template.invitations, {
        onDelete: 'SET NULL',
        nullable: true,
    })
    @JoinColumn({ name: 'templateId' })
    template: Template | null;

    @OneToMany(() => MediaAsset, (asset) => asset.invitation)
    mediaAssets: MediaAsset[];
}
