const image = (id: string, width = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=75`;

export const MENU_IMAGES: Record<string, string> = {
  item_001: image("photo-1565299624946-b28f40a0ae38"),
  item_002: image("photo-1599487488170-d11ec9c172f0"),
  item_003: image("photo-1598103442097-8b74394b95c6"),
  item_004: image("photo-1568901346375-23c9450c58cd"),
  item_005: image("photo-1558030006-450675393462"),
  item_006: image("photo-1467003909585-2f8a72700288"),
  item_007: image("photo-1559339352-11d035aa65de"),
  item_008: image("photo-1573080496219-bb080dd4f877"),
  item_009: image("photo-1437750769465-301382cdf094"),
  item_010: image("photo-1565958011703-44f9829ba187"),
  item_011: image("photo-1624353365286-3f8d62daad51"),
  item_012: image("photo-1510591509098-f4fdc6d0ff04"),
  item_013: image("photo-1572442388796-11668a67e53d"),
};

export const HERO_IMAGE = image("photo-1517248135467-4c7edcad34c4", 1400);
export const STORY_IMAGE = image("photo-1555396273-367ea4eb4db5", 1400);
export const DINING_IMAGE = image("photo-1504674900247-0877df9cc836", 1400);
export const DINING_INTERIOR_IMAGE = image("photo-1424847651672-bf20a4b0982b", 1400);
export const RESERVATION_IMAGE = image("photo-1552566626-52f8b828add9", 1400);

export const GALLERY_IMAGES = [
  { id: "gallery_001", src: image("photo-1551782450-a2132b4ba21d", 1200), alt: "A freshly prepared plate at Harbor & Hearth" },
  { id: "gallery_002", src: image("photo-1550547660-d9450f859349", 1200), alt: "The Harbor Burger with fries" },
  { id: "gallery_003", src: image("photo-1512621776951-a57141f2eefd", 1200), alt: "A bright, seasonal salad" },
  { id: "gallery_004", src: image("photo-1540189549336-e6e99c3679fe", 1200), alt: "A composed salad with seasonal vegetables" },
  { id: "gallery_005", src: MENU_IMAGES.item_007, alt: "The Maine lobster roll" },
  { id: "gallery_006", src: MENU_IMAGES.item_010, alt: "A warm apple tart with vanilla ice cream" },
  { id: "gallery_007", src: MENU_IMAGES.item_013, alt: "A cappuccino in a ceramic cup" },
  { id: "gallery_008", src: image("photo-1504754524776-8f4f37790ca0", 1200), alt: "A seasonal plate from the Harbor & Hearth kitchen" },
  { id: "gallery_009", src: image("photo-1579871494447-9811cf80d66c", 1200), alt: "A finished dish presented at the restaurant" },
];