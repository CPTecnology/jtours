import migrationMap from "../../../../cloudinary-migration-map.json";

const galleryImages = Object.entries(migrationMap)
  .filter(
    ([path, image]) =>
      path.startsWith("images/gallery/") &&
      image.resourceType === "image" &&
      image.uploaded
  )
  .map(([, image]) => ({
    public_id: image.publicId,
    secure_url: image.url,
  }));

export async function GET() {
  return Response.json(galleryImages, {
    headers: {
      "Cache-Control": "public, max-age=3600",
    },
  });
}
