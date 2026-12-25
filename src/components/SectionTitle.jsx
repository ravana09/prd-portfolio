import { useReveal } from '../hooks/useReveal.js';

/** Big section heading. Its letters tip in when it scrolls into view. */
export default function SectionTitle({ children, side = 'left', as: Tag = 'h2' }) {
  const [ref, state] = useReveal();
  let index = 0;
  return (
    <Tag ref={ref} className={`title ${side} ${state}`} aria-label={children}>
      {children.split(' ').map((word) => (
        <span className="word" aria-hidden="true" key={word}>
          {[...word].map((letter) => (
            <span className="letter" style={{ '--i': index++ }} key={index}>
              {letter}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}
