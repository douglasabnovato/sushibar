/* Aba de categoria acessível: só a aba ativa entra no Tab; as setas trocam de aba (padrão APG) */
interface PropTypes {
  id: string;
  isSelected: boolean;
  contentValue: string;
  controls: string;
  onClick(): void;
}

export default function ProductOptionSelected({ id, contentValue, isSelected, controls, onClick }: PropTypes) {
  return (
    <button type="button" role="tab" id={id} aria-selected={isSelected} aria-controls={controls} tabIndex={isSelected ? 0 : -1} onClick={onClick} className="aba">
      {contentValue}
    </button>
  );
}
/* Fim de ProductOptionSelected.tsx */
