import { DynamicModule } from '@nestjs/common';
import { VkIdModuleOptions, VkIdModuleAsyncOptions } from './interfaces';
export declare class VkIdModule {
    static forRoot(options: VkIdModuleOptions): DynamicModule;
    static forRootAsync(options: VkIdModuleAsyncOptions): DynamicModule;
}
