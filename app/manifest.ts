import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: 'SG Toolbox',
        short_name: 'SG Toolbox',
        description: 'The ultimate Singaporean homeowner & lifestyle calculator suite.',
        start_url: '/',
        display: 'standalone',
        background_color: '#F4F4F5', // Paper color
        theme_color: '#D94A3D', // Accent color
        icons: [
            {
                src: '/favicon.ico',
                sizes: 'any',
                type: 'image/x-icon',
            },
        ],
    };
}
