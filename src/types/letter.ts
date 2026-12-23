export type MemoryIllustrationId =
  | 'year'
  | 'norderney'
  | 'maastricht'
  | 'lyon'
  | 'luettich'
  | 'home'
  | 'clues'
  | 'gift';

export interface MemoryPhoto {
  id: MemoryIllustrationId;
  caption: string;
  subcaption?: string;
  aspect: 'landscape' | 'portrait' | 'square';
  src: string | null;
}

export interface VacationMemory {
  id: string;
  place: string;
  note?: string;
  text: string;
  photo: MemoryPhoto;
}

export interface LetterPayload {
  handmadeNote: string;
  greeting: string;
  intro: string;
  introPhoto: MemoryPhoto;
  vacationsHeading: string;
  vacations: VacationMemory[];
  livingTogether: {
    lead: string;
    paragraphs: string[];
    highlight: string;
    photo: MemoryPhoto;
  };
  giftClues: {
    intro: string;
    hollandLine: string;
    clues: string[];
    photo?: MemoryPhoto;
    outro: string;
  };
  finale: {
    text: string;
    giftPrompt: string;
    giftOpenedNote: string;
    surprisePhotos: MemoryPhoto[];
  };
}
