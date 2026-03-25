import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    ManyToOne,
    JoinColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Invitation } from '../../invitations/entities/invitation.entity';

@Entity('payments')
export class Payment {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: 'uuid' })
    userId: string;

    @Column({ type: 'uuid' })
    invitationId: string;

    @Column({ type: 'varchar', length: 255, unique: true })
    idempotencyKey: string;

    @Column({ type: 'decimal', precision: 10, scale: 2 })
    amount: number;

    @Column({ type: 'varchar', length: 3, default: 'KZT' })
    currency: string;

    @Column({ type: 'varchar', length: 20, default: 'pending' })
    status: string;

    @Column({ type: 'varchar', length: 50, default: 'kaspi' })
    provider: string;

    @Column({ type: 'varchar', length: 255, nullable: true })
    providerTxId: string | null;

    @Column({ type: 'simple-json', nullable: true })
    webhookPayload: Record<string, any> | null;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    @ManyToOne(() => User, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'userId' })
    user: User;

    @ManyToOne(() => Invitation, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'invitationId' })
    invitation: Invitation;
}
