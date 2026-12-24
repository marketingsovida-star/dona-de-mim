import { useEffect, useId, useRef, useState } from "react";
import { X } from "lucide-react";
import type { SingleProductId } from "./commerce";
import { products } from "./data";

export type FormulaId = SingleProductId;

export function CompositionButton({ id, compact = false }: { id: FormulaId; compact?: boolean }) {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const product = products[id];

  useEffect(() => {
    if (!open || !dialog.current) return;
    const element = dialog.current;
    const previousOverflow = document.body.style.overflow;
    element.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
      trigger.current?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <>
      <button
        ref={trigger}
        type="button"
        className="composition-button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
      >
        {compact ? "Ver ingredientes" : "Ver composição completa"}
      </button>
      <dialog
        ref={dialog}
        className="composition-dialog"
        aria-labelledby={titleId}
        onClose={(event) => {
          if (!event.currentTarget.open) setOpen(false);
        }}
        onKeyDown={(event) => {
          if (event.key !== "Tab") return;
          const stops = Array.from(
            event.currentTarget.querySelectorAll<HTMLElement>(
              'button:not(:disabled), [href], [tabindex="0"]',
            ),
          );
          const first = stops[0];
          const last = stops[stops.length - 1];
          if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first?.focus();
          } else if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last?.focus();
          }
        }}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          if (
            event.clientX < bounds.left ||
            event.clientX > bounds.right ||
            event.clientY < bounds.top ||
            event.clientY > bounds.bottom
          )
            setOpen(false);
        }}
      >
        <div className="composition-dialog-heading">
          <div>
            <p>Composição completa</p>
            <h2 id={titleId}>{product.name}</h2>
          </div>
          <button
            type="button"
            className="dialog-close"
            onClick={() => setOpen(false)}
            aria-label="Fechar composição"
          >
            <X size={21} />
          </button>
        </div>
        <div className="composition-dialog-body" tabIndex={0}>
          <p className="composition-context">
            {product.moment} · {product.size}.
          </p>
          {compact ? <ul className="formula-list">{product.ingredients.map(([name]) => <li key={name}>{name.replace(" q.s.p.", "")}</li>)}</ul> : <>
          <table className="composition-table">
            <thead>
              <tr>
                <th scope="col">Ingrediente</th>
                <th scope="col">Concentração / quantidade</th>
              </tr>
            </thead>
            <tbody>
              {product.ingredients.map(([name, amount]) => (
                <tr key={name}>
                  <th scope="row">{id === "fresh" ? name.replace(" q.s.p.", "") : name}</th>
                  <td>{id === "fresh" && amount === "70 g" ? "q.s.p." : amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {product.compositionNote && (
            <p className="composition-note">{product.compositionNote}</p>
          )}
          <div className="composition-use">
            <h3>Modo de uso</h3>
            <p>{product.preparation}</p>
            <p>
              Conservar ao abrigo da luz, calor e umidade. Siga as orientações
              da embalagem.
            </p>
          </div>
          </>}
        </div>
      </dialog>
    </>
  );
}
