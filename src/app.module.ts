import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { TemplatesModule } from './templates/templates.module';
import { InvitationsModule } from './invitations/invitations.module';
import { MediaModule } from './media/media.module';
import { User } from './users/entities/user.entity';
import { Template } from './templates/entities/template.entity';
import { Invitation } from './invitations/entities/invitation.entity';
import { MediaAsset } from './media/entities/media-asset.entity';
import { Payment } from './payments/entities/payment.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'better-sqlite3',
      database: process.env.DATABASE_PATH || './data/iinvite.sqlite',
      entities: [User, Template, Invitation, MediaAsset, Payment],
      synchronize: true, // Auto-create tables in dev (disable in prod!)
    }),
    AuthModule,
    UsersModule,
    TemplatesModule,
    InvitationsModule,
    MediaModule,
  ],
})
export class AppModule { }
