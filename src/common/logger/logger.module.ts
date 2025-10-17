import { Global, Logger, Module } from '@nestjs/common';

@Global()
@Module({
  providers: [
    {
      provide: Logger,
      useValue: new Logger('GlobalLogger', { timestamp: true }),
    },
  ],
  exports: [Logger],
})
export class LoggerModule {}
