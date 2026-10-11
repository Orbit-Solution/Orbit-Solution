import React from 'react';

export interface ImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fill?: boolean;
}

const Image = React.forwardRef<HTMLImageElement, ImageProps>(
  ({ src, alt = '', width, height, className, style, loading = 'lazy', fill, ...props }, ref) => {
    const computedStyle = fill
      ? { position: 'absolute', height: '100%', width: '100%', left: 0, top: 0, right: 0, bottom: 0, objectFit: 'cover' as const, ...style }
      : style;

    return (
      <img
        ref={ref}
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={className}
        loading={loading}
        style={computedStyle}
        {...props}
      />
    );
  }
);

Image.displayName = 'Image';

export default Image;
export { Image };
