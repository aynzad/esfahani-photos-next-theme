import { getPlaiceholder } from 'plaiceholder'
import { defaultImageBlurData } from '@app/helpers/configs'

export async function getImagesBlurData(
  images: string[]
): Promise<ImagesBlurData> {
  const imagesBlurData: ImagesBlurData = {}

  for (const url of images) {
    if (url) {
      const response = await fetch(url)
      if (!response.ok) {
        throw new Error(`Failed to fetch ${url}: ${response.status}`)
      }
      const buffer = Buffer.from(await response.arrayBuffer())
      const { base64 } = await getPlaiceholder(buffer)
      imagesBlurData[url] = base64
    } else {
      imagesBlurData[url] = defaultImageBlurData
    }
  }

  return imagesBlurData
}
