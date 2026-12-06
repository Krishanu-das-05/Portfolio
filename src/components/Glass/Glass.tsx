import type { ComponentPropsWithoutRef, ElementType } from 'react';

type Props<T extends ElementType> = { as?: T } & ComponentPropsWithoutRef<T>;

/** Every text block over the shader sits on one of these. */
export function Glass<T extends ElementType = 'div'>({ as, className = '', ...rest }: Props<T>) {
  const Tag: ElementType = as ?? 'div';
  return <Tag className={`glass ${className}`} {...rest} />;
}
