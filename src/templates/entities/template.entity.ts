import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    OneToMany,
} from 'typeorm';
import { Invitation } from '../../invitations/entities/invitation.entity';

@Entity('templates')
export class Template {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: 'varchar', length: 255 })
    name: string;

    @Column({ type: 'varchar', length: 255, unique: true })
    slug: string;

    @Column({ type: 'text', nullable: true })
    description: string | null;

    @Column({ type: 'varchar', length: 512, nullable: true })
    previewImageUrl: string | null;

    @Column({ type: 'simple-json', default: '[]' })
    blocksSchema: Record<string, any>[];

    @Column({ type: 'boolean', default: false })
    isPremium: boolean;

    @Column({ type: 'boolean', default: true })
    isActive: boolean;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    @OneToMany(() => Invitation, (invitation) => invitation.template)
    invitations: Invitation[];
}
