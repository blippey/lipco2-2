export interface AssetSource {
  readonly primary: string;
  readonly localFallback: string;
}

const GITHUB_MAIN_BASE = 'https://github.com/blippey/lipco-assets/blob/main/';
const GITHUB_PINNED_BASE =
  'https://github.com/blippey/lipco-assets/blob/d8d0afa4117a419e95e41aaacbef6e5ba170e212/';

export const COMPANY_ASSETS = {
  logo: {
    primary: `${GITHUB_PINNED_BASE}Lipco-logo.png?raw=true`,
    localFallback: '/assets/Lipco-logo.png',
  },
  heroFacility: {
    primary: `${GITHUB_MAIN_BASE}1.jpg?raw=true`,
    localFallback: '/assets/1.jpg',
  },
  sanFernandoExterior: {
    primary: `${GITHUB_MAIN_BASE}1803-1.jpg?raw=true`,
    localFallback: '/assets/1803-1.jpg',
  },
  sanFernandoInterior: {
    primary: `${GITHUB_MAIN_BASE}1803-2.jpg?raw=true`,
    localFallback: '/assets/1803-2.jpg',
  },
  mikeHartt: {
    primary: `${GITHUB_PINNED_BASE}IMG_1335.jpg?raw=true`,
    localFallback: '/assets/IMG_1335.jpg',
  },
  billHunter: {
    primary: `${GITHUB_PINNED_BASE}Bill.jpg?raw=true`,
    localFallback: '/assets/Bill.jpg',
  },
  portfolio: [
    {
      primary: `${GITHUB_PINNED_BASE}2.avif?raw=true`,
      localFallback: '/assets/2.avif',
    },
    {
      primary: `${GITHUB_PINNED_BASE}3.jpg?raw=true`,
      localFallback: '/assets/3.jpg',
    },
    {
      primary: `${GITHUB_PINNED_BASE}4.jpg?raw=true`,
      localFallback: '/assets/4.jpg',
    },
    {
      primary: `${GITHUB_PINNED_BASE}5.jpg?raw=true`,
      localFallback: '/assets/5.jpg',
    },
    {
      primary: `${GITHUB_PINNED_BASE}6.jpg?raw=true`,
      localFallback: '/assets/6.jpg',
    },
  ],
} as const satisfies {
  logo: AssetSource;
  heroFacility: AssetSource;
  sanFernandoExterior: AssetSource;
  sanFernandoInterior: AssetSource;
  mikeHartt: AssetSource;
  billHunter: AssetSource;
  portfolio: readonly AssetSource[];
};
