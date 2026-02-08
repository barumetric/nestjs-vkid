import { ModuleMetadata, Type } from '@nestjs/common';
export interface VkIdModuleOptions {
    clientId: string;
    redirectUri: string;
    baseUrl?: string;
}
export interface VkIdModuleAsyncOptions extends Pick<ModuleMetadata, 'imports'> {
    useFactory?: (...args: any[]) => Promise<VkIdModuleOptions> | VkIdModuleOptions;
    inject?: any[];
    useClass?: Type<VkIdModuleOptionsFactory>;
    useExisting?: Type<VkIdModuleOptionsFactory>;
}
export interface VkIdModuleOptionsFactory {
    createVkIdOptions(): Promise<VkIdModuleOptions> | VkIdModuleOptions;
}
