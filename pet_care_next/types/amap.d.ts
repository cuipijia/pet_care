// AMap (高德地图) type declarations
declare namespace AMap {
  class Map {
    constructor(container: string | HTMLElement, opts?: MapOptions);
    destroy(): void;
  }
  interface MapOptions {
    zoom?: number;
    center?: [number, number];
    mapStyle?: string;
    showIndoorMap?: boolean;
    features?: string[];
  }
  class Marker {
    constructor(opts?: MarkerOptions);
    setMap(map: Map): void;
    getPosition(): [number, number];
    on(event: string, handler: (...args: any[]) => void): void;
  }
  interface MarkerOptions {
    position?: [number, number];
    icon?: Icon;
    anchor?: string;
    offset?: Pixel;
  }
  class Icon {
    constructor(opts?: IconOptions);
  }
  interface IconOptions {
    size?: Size;
    image?: string;
    imageSize?: Size;
    imageOffset?: Pixel;
  }
  class Size {
    constructor(width: number, height: number);
  }
  class Pixel {
    constructor(x: number, y: number);
  }
  class InfoWindow {
    constructor(opts?: InfoWindowOptions);
    open(map: Map, position: [number, number]): void;
    close(): void;
  }
  interface InfoWindowOptions {
    content?: string;
    contentSize?: Size;
    offset?: Pixel;
    closeWhenClickMap?: boolean;
  }
}
