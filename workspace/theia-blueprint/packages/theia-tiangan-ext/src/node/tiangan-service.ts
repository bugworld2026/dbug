import { injectable } from '@theia/core/shared/inversify';

@injectable()
export class TianganService {
    async getStatus(): Promise<string> {
        return "Tiangan backend is alive and responding.";
    }
}