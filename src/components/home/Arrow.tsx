const glyphs = { ne: '↗', se: '↘' } as const;

interface ArrowProps {
  direction?: keyof typeof glyphs;
  as?: 'span' | 'b';
}

/** Decorative arrow that nudges in its own direction when its link is hovered. */
export function Arrow({ direction = 'ne', as: Tag = 'span' }: ArrowProps) {
  return (
    <Tag className={`arrow ${direction}`} aria-hidden="true">
      {glyphs[direction]}
    </Tag>
  );
}
