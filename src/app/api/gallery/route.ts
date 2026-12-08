
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

export async function GET() {
  try {
    const images: {
      public_id: string;
      secure_url: string;
      width: number;
      height: number;
      format: string;
    }[] = [];

    let nextCursor: string | undefined;

    do {
      let query = cloudinary.search
        .expression(
          "resource_type:image AND tags=website-migration"
        )
        .sort_by("created_at", "desc")
        .max_results(500);

      if (nextCursor) {
        query = query.next_cursor(nextCursor);
      }

      const result = await query.execute();

      images.push(...result.resources);

      nextCursor = result.next_cursor;
    } while (nextCursor);

    return Response.json(images, {
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
      },
    });
  } catch (error) {
    console.error("Erro ao carregar galeria:", error);

    return Response.json(
      { error: "Não foi possível carregar as fotografias." },
      { status: 500 }
    );
  }
}
