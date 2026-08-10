function Card({ children, pinned = false, as: As = 'div', className = '', ...rest }) {
  return (
    <As
      className={[
        pinned ? 'pinned' : '',
        'rounded-sm bg-panel p-5 shadow-card ring-1 ring-line/70',
        className,
      ].join(' ')}
      {...rest}
    >
      {children}
    </As>
  );
}

export default Card;
