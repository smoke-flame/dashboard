interface ILocaStorageService {
    get: <T>(key: string) => T | null;
    set: (key: string, item: unknown) => void;
}

export type { ILocaStorageService };
