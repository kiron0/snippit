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

const iconSizes = [16, 32, 48, 180, 192, 512]
const iconImages = new Map(
  await Promise.all(
    iconSizes.map(async (size) => [
      size,
      await sharp(iconSource)
        .resize(size, size)
        .png({ compressionLevel: 9 })
        .toBuffer(),
    ])
  )
)

function getIcon(size) {
  const image = iconImages.get(size)

  if (!image) {
    throw new Error(`Missing rendered icon size: ${size}`)
  }

  return image
}

const icoSizes = [16, 32, 48]
const icoImages = icoSizes.map(getIcon)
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

const iconOutputs = [
  [16, path.join(iconsDir, "icon-16.png")],
  [32, path.join(iconsDir, "icon-32.png")],
  [48, path.join(iconsDir, "icon-48.png")],
  [192, path.join(iconsDir, "icon-192.png")],
  [512, path.join(iconsDir, "icon-512.png")],
  [180, path.join(publicDir, "apple-touch-icon.png")],
  [16, path.join(publicDir, "favicon-16x16.png")],
  [32, path.join(publicDir, "favicon-32x32.png")],
  [192, path.join(publicDir, "android-chrome-192x192.png")],
  [512, path.join(publicDir, "android-chrome-512x512.png")],
]

const maskableImage = await sharp(maskableSource)
  .resize(512, 512)
  .png({ compressionLevel: 9 })
  .toBuffer()

await Promise.all([
  ...iconOutputs.map(([size, target]) => writeFile(target, getIcon(size))),
  writeFile(path.join(iconsDir, "icon-maskable-512.png"), maskableImage),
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
