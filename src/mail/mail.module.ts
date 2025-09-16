import { Module } from '@nestjs/common';
import { MailService } from './mail.service';
import { MailController } from './mail.controller';
import { MailerModule } from '@nestjs-modules/mailer';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule,
    MailerModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        transport: {
          host: configService.get('MAIL_HOST') || configService.get('EMAIL_HOST'),
          port: parseInt(configService.get('MAIL_PORT') || configService.get('EMAIL_PORT') || '587'),
          secure: configService.get('MAIL_SECURE') === 'true',
          auth: {
            user: configService.get('MAIL_USER') || configService.get('EMAIL_USER'),
            pass: configService.get('MAIL_PASSWORD') || configService.get('EMAIL_PASSWORD'),
          },
        },
        defaults: {
          from: `"${configService.get('PLATFORM_NAME') || 'Gadgeto'}" <${configService.get('MAIL_FROM') || configService.get('EMAIL_FROM')}>`,
        },
      }),
    }),
  ],
  controllers: [MailController],
  providers: [MailService],
  exports: [MailService],
})
export class MailModule {}
