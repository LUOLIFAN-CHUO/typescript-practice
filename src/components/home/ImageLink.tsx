import { assetUrl } from '@/lib/utils';
import { Arrow } from './Arrow';

interface ImageLinkProps {
  className: string;
  src: string;
  alt: string;
  caption: string;
  label: string;
  width?: number;
  height?: number;
}

/** A screenshot that opens at full size in a new tab. */
export function ImageLink({ className, src, alt, caption, label, width, height }: ImageLinkProps) {
  return (
    <a
      className={`${className} image-link`}
      href={assetUrl(src)}
      target="_blank"
      rel="noopener"
      aria-label={label}
      data-press="0.985"
    >
      <img src={assetUrl(src)} alt={alt} width={width} height={height} />
      <span>
        {caption} <Arrow as="b" />
      </span>
    </a>
  );
}
