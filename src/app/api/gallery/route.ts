
import { v2 as cloudinary } from "cloudinary";
import { io } from "next/cache";

type GalleryImage = {
  public_id: string;
  secure_url: string;
  width: number;
  height: number;
  format: string;
};

export async function GET() {
  await io();

  try {
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
      secure: true,
    });

    const folder =
      process.env.CLOUDINARY_FOLDER || "jtours";

    const images: GalleryImage[] = [];
    let nextCursor: string | undefined;

    do {
      let query = cloudinary.search
        .expression(
          `asset_folder="${folder}/images/gallery" AND resource_type:image AND tags=website-migration`
        )
        .sort_by("created_at", "desc")
        .max_results(500);

      if (nextCursor) {
        query = query.next_cursor(nextCursor);
      }

      const result = await query.execute();

      images.push(
        ...result.resources.map((image: GalleryImage) => ({
          public_id: image.public_id,
          secure_url: image.secure_url,
          width: image.width,
          height: image.height,
          format: image.format,
        }))
      );

      nextCursor = result.next_cursor;
    } while (nextCursor);

    return Response.json(images, {
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("Erro ao carregar galeria:", error);

    return Response.json(
      { error: "Não foi possível carregar a galeria." },
      { status: 500 }
    );
  }
}
