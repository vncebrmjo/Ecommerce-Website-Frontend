export interface Environment {
    readonly production: boolean;
    readonly apiUrl: string;
    readonly apiTimeout: number;
    readonly enableLogging: boolean;

    readonly cloudinary: {
        readonly cloudName: string;
        readonly uploadPreset: string;
    };
}

