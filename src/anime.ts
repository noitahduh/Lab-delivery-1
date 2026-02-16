export interface AnimeDetail {
  mal_id: number;
  title: string;
  synopsis: string;
  images: {
    jpg: {
      large_image_url: string;
    };
  };
  titles: {
    type: string;
    title: string;
  }[];
  aired: {
    from: string;
    to: string;
  };
}

export interface Anime {
  mal_id: number;
  title: string;
  synopsis: string;
  images: {
    jpg: {
      large_image_url: string;
    };
  };
}

