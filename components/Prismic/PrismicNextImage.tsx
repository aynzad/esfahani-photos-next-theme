import { isFilled } from '@prismicio/helpers'
import type { ImageFieldImage } from '@prismicio/types'
import { buildURL } from 'imgix-url-builder'
import type { ImgixURLParams } from 'imgix-url-builder'
import type { ImageProps } from 'next/legacy/image'
import Image from 'next/legacy/image'

export type Props = Omit<ImageProps, 'src' | 'alt' | 'width' | 'height'> & {
  field: ImageFieldImage | null | undefined
  imgixParams?: ImgixURLParams
  alt?: string
}

export const PrismicNextImage: React.FC<Props> = ({
  field,
  imgixParams = {},
  alt,
  layout,
  ...restProps
}) => {
  if (isFilled.imageThumbnail(field)) {
    const src = buildURL(field.url, imgixParams)

    return (
      <Image
        src={src}
        width={layout === 'fill' ? undefined : field.dimensions.width}
        height={layout === 'fill' ? undefined : field.dimensions.height}
        alt={alt ?? (field.alt || '')}
        layout={layout}
        {...restProps}
      />
    )
  } else {
    return null
  }
}

PrismicNextImage.displayName = 'PrismicNextImage'
