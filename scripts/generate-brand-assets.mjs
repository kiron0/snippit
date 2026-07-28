import { mkdir, readFile, writeFile } from "node:fs/promises"
import path from "node:path"
import process from "node:process"
import { Resvg } from "@resvg/resvg-js"
import sharp from "sharp"

const root = process.cwd()
const publicDir = path.join(root, "public")
const brandDir = path.join(publicDir, "brand")
const iconsDir = path.join(publicDir, "icons")
const iconSource = path.join(brandDir, "icon-source.svg")
const maskableSource = path.join(brandDir, "icon-maskable-source.svg")
const ogSource = path.join(brandDir, "og-source.svg")
const ogFonts = [
  path.join(brandDir, "fonts/space-grotesk-regular.ttf"),
  path.join(brandDir, "fonts/space-grotesk-bold.ttf"),
]

await mkdir(iconsDir, { recursive: true })

const iconTargets = [
  [16, "icon-16.png"],
  [32, "icon-32.png"],
  [48, "icon-48.png"],
  [192, "icon-192.png"],
  [512, "icon-512.png"],
]

await Promise.all(
  iconTargets.map(([size, filename]) =>
    sharp(iconSource)
      .resize(size, size)
      .png({ compressionLevel: 9 })
      .toFile(path.join(iconsDir, filename))
  )
)

const icoSizes = [16, 32, 48]
const icoImages = await Promise.all(
  icoSizes.map((size) => readFile(path.join(iconsDir, `icon-${size}.png`)))
)
const icoHeaderSize = 6 + icoImages.length * 16
const icoHeader = Buffer.alloc(icoHeaderSize)
icoHeader.writeUInt16LE(0, 0)
icoHeader.writeUInt16LE(1, 2)
icoHeader.writeUInt16LE(icoImages.length, 4)

let icoOffset = icoHeaderSize
icoImages.forEach((image, index) => {
  const entryOffset = 6 + index * 16
  const size = icoSizes[index]
  icoHeader.writeUInt8(size, entryOffset)
  icoHeader.writeUInt8(size, entryOffset + 1)
  icoHeader.writeUInt8(0, entryOffset + 2)
  icoHeader.writeUInt8(0, entryOffset + 3)
  icoHeader.writeUInt16LE(1, entryOffset + 4)
  icoHeader.writeUInt16LE(32, entryOffset + 6)
  icoHeader.writeUInt32LE(image.length, entryOffset + 8)
  icoHeader.writeUInt32LE(icoOffset, entryOffset + 12)
  icoOffset += image.length
})

await writeFile(
  path.join(publicDir, "favicon.ico"),
  Buffer.concat([icoHeader, ...icoImages])
)

await sharp(maskableSource)
  .resize(512, 512)
  .png({ compressionLevel: 9 })
  .toFile(path.join(iconsDir, "icon-maskable-512.png"))

await Promise.all([
  sharp(iconSource)
    .resize(180, 180)
    .png({ compressionLevel: 9 })
    .toFile(path.join(publicDir, "apple-touch-icon.png")),
  sharp(iconSource)
    .resize(16, 16)
    .png({ compressionLevel: 9 })
    .toFile(path.join(publicDir, "favicon-16x16.png")),
  sharp(iconSource)
    .resize(32, 32)
    .png({ compressionLevel: 9 })
    .toFile(path.join(publicDir, "favicon-32x32.png")),
  sharp(iconSource)
    .resize(192, 192)
    .png({ compressionLevel: 9 })
    .toFile(path.join(publicDir, "android-chrome-192x192.png")),
  sharp(iconSource)
    .resize(512, 512)
    .png({ compressionLevel: 9 })
    .toFile(path.join(publicDir, "android-chrome-512x512.png")),
])

const ogSvg = await readFile(ogSource, "utf8")
const ogRenderer = new Resvg(ogSvg, {
  fitTo: { mode: "width", value: 1200 },
  font: {
    fontFiles: ogFonts,
    loadSystemFonts: false,
    defaultFontFamily: "Space Grotesk",
  },
})
const ogPng = ogRenderer.render().asPng()

await Promise.all([
  writeFile(path.join(publicDir, "og-image.png"), ogPng),
  writeFile(path.join(publicDir, "og.png"), ogPng),
])

console.log("Generated Snippit icons and social image.")
