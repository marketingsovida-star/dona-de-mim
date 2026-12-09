export const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

export const assetUrl = (path: string) =>
  `${basePath}/${path.replace(/^\/+/, "")}`;
