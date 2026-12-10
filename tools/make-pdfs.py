"""Turn the 300 dpi renders from tools/render-prints.js into the print files.

    python3 tools/make-pdfs.py

argd4190/poster/print-files/*.png  →  argd4190/poster/print-files/*.jpg   (sRGB, 300 dpi, quality 95)
                          →  argd4190/poster/FACADES_0N_City_11x17.pdf          (trim size, every city)
                          →  argd4190/poster/FACADES_01_Charleston_13x19-sheet_cropmarks.pdf
                             (13 × 19 in sheet, 0.125 in bleed, crop marks: for the Epson)
Needs Pillow and reportlab (pip install pillow reportlab).
"""
import glob
import os

from PIL import Image
from reportlab.lib.units import inch
from reportlab.pdfgen import canvas

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FILES = os.path.join(ROOT, "argd4190", "poster", "print-files")
OUT = os.path.join(ROOT, "argd4190", "poster")
PAPER = (244, 240, 229)          # the poster's paper colour, #F4F0E5
BLEED = 0.125                    # in
HERO = "FACADES_01_Charleston"


def to_jpg(png):
    jpg = png[:-4] + ".jpg"
    Image.open(png).convert("RGB").save(jpg, "JPEG", quality=95, dpi=(300, 300), optimize=True, subsampling=0)
    os.remove(png)
    return jpg


def trim_pdf(jpg, stem):
    path = os.path.join(OUT, stem.replace("_300dpi", "") + ".pdf")
    c = canvas.Canvas(path, pagesize=(11 * inch, 17 * inch))
    c.setTitle(stem.replace("_", " "))
    c.setAuthor("Dylan Riegert")
    c.drawImage(jpg, 0, 0, 11 * inch, 17 * inch)
    c.showPage(); c.save()
    return path


def sheet_pdf(jpg, stem):
    """Poster centred on a 13 × 19 in sheet, paper colour bled 0.125 in past the trim, with crop marks."""
    path = os.path.join(OUT, stem.replace("_11x17_300dpi", "") + "_13x19-sheet_cropmarks.pdf")
    W, H = 13 * inch, 19 * inch
    x0, y0 = (W - 11 * inch) / 2, (H - 17 * inch) / 2
    b = BLEED * inch
    c = canvas.Canvas(path, pagesize=(W, H))
    c.setTitle(stem.replace("_", " ") + " (13 x 19 sheet, crop marks)")
    c.setAuthor("Dylan Riegert")
    c.setFillColorRGB(*[v / 255 for v in PAPER]); c.setStrokeColorRGB(*[v / 255 for v in PAPER])
    c.rect(x0 - b, y0 - b, 11 * inch + 2 * b, 17 * inch + 2 * b, fill=1, stroke=0)
    c.drawImage(jpg, x0, y0, 11 * inch, 17 * inch)
    c.setStrokeColorRGB(0, 0, 0); c.setLineWidth(0.25)
    gap, ln = b + 0.0625 * inch, 0.375 * inch          # marks start outside the bleed
    for x in (x0, x0 + 11 * inch):
        c.line(x, y0 - gap, x, y0 - gap - ln); c.line(x, y0 + 17 * inch + gap, x, y0 + 17 * inch + gap + ln)
    for y in (y0, y0 + 17 * inch):
        c.line(x0 - gap, y, x0 - gap - ln, y); c.line(x0 + 11 * inch + gap, y, x0 + 11 * inch + gap + ln, y)
    c.setFont("Helvetica", 7); c.setFillColorRGB(0.3, 0.3, 0.3)
    c.drawString(x0, y0 - gap - ln - 10, stem.replace("_300dpi", "") + "  ·  trim 11 × 17 in  ·  bleed 0.125 in  ·  print at 100 %, then trim on the marks")
    c.showPage(); c.save()
    return path


if __name__ == "__main__":
    for png in sorted(glob.glob(os.path.join(FILES, "*.png"))):
        to_jpg(png)
    for jpg in sorted(glob.glob(os.path.join(FILES, "*.jpg"))):
        stem = os.path.basename(jpg)[:-4]
        print("✓", os.path.relpath(trim_pdf(jpg, stem), ROOT))
        if stem.startswith(HERO):
            print("✓", os.path.relpath(sheet_pdf(jpg, stem), ROOT))
