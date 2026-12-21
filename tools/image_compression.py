from io import BytesIO
import os
from pathlib import Path
import shutil
import tempfile

from PIL import Image, ImageOps


MAX_IMAGE_BYTES = 800_000
FORMATS_BY_EXTENSION = {
    ".jpg": "JPEG",
    ".jpeg": "JPEG",
    ".png": "PNG",
    ".webp": "WEBP",
    ".tif": "TIFF",
    ".tiff": "TIFF",
}


def compress_image(source: Path, destination: Path, output_format: str | None = None) -> None:
    with Image.open(source) as opened:
        image_format = output_format or opened.format
        if image_format not in {"JPEG", "PNG", "WEBP", "TIFF"}:
            raise ValueError(f"Formato immagine non supportato: {source}")
        if getattr(opened, "n_frames", 1) != 1:
            raise ValueError(f"Le immagini animate o multipagina non sono supportate: {source}")
        if source.stat().st_size <= MAX_IMAGE_BYTES and opened.format == image_format:
            if source != destination:
                shutil.copy2(source, destination)
            return

        image = ImageOps.exif_transpose(opened)
        metadata = {}
        if image.info.get("icc_profile"):
            metadata["icc_profile"] = image.info["icc_profile"]
        exif = image.getexif()
        if exif:
            metadata["exif"] = exif.tobytes()

        if image_format == "JPEG":
            if image.mode in ("RGBA", "LA") or "transparency" in image.info:
                rgba = image.convert("RGBA")
                background = Image.new("RGB", rgba.size, "white")
                background.paste(rgba, mask=rgba.getchannel("A"))
                image = background
            elif image.mode not in ("RGB", "L"):
                image = image.convert("RGB")
        elif image_format in {"PNG", "WEBP"} and image.mode not in ("RGB", "RGBA", "L", "LA", "P"):
            image = image.convert("RGBA" if "A" in image.getbands() else "RGB")

        while True:
            attempts: list[tuple[Image.Image | None, dict[str, int | bool | str]]] = []
            if image_format == "JPEG":
                attempts = [(image, {"quality": quality, "optimize": True}) for quality in (90, 85, 80, 75, 70)]
            elif image_format == "WEBP":
                attempts = [(image, {"quality": quality, "method": 6}) for quality in (90, 85, 80, 75, 70)]
            elif image_format == "PNG":
                attempts = [(image, {"optimize": True})]
            else:
                attempts = [(image, {"compression": "tiff_deflate"})]

            if image_format == "PNG" and image.mode in ("RGB", "RGBA"):
                attempts.append((None, {"optimize": True}))

            for candidate, options in attempts:
                if candidate is None:
                    candidate = image.quantize(colors=256, method=Image.Quantize.FASTOCTREE)
                buffer = BytesIO()
                candidate.save(buffer, format=image_format, **options, **metadata)
                if buffer.tell() <= MAX_IMAGE_BYTES:
                    with tempfile.NamedTemporaryFile(dir=destination.parent, delete=False) as temp:
                        temp_path = Path(temp.name)
                        try:
                            temp.write(buffer.getvalue())
                        except BaseException:
                            temp_path.unlink(missing_ok=True)
                            raise
                    try:
                        os.chmod(temp_path, source.stat().st_mode & 0o777)
                        os.replace(temp_path, destination)
                    finally:
                        temp_path.unlink(missing_ok=True)
                    return

            width, height = image.size
            new_size = (max(1, int(width * 0.85)), max(1, int(height * 0.85)))
            if new_size == image.size:
                raise ValueError(f"Impossibile ridurre l'immagine a 800 KB: {source}")
            image = image.resize(new_size, Image.Resampling.LANCZOS)
