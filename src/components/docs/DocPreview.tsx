"use client";

import { docSubtotal, lineTotal, type DocData } from "@/config/docs";
import type { Dict } from "@/i18n";

function Party({ title, party }: { title: string; party: DocData["seller"] }) {
  return (
    <div className="doc-party">
      <h3>{title}</h3>
      <p className="strong">{party.company || party.name || "-"}</p>
      {party.company && party.name ? <p>{party.name}</p> : null}
      {party.address ? <p>{party.address}</p> : null}
      {party.taxId ? <p>NIP/VAT: {party.taxId}</p> : null}
      {party.email ? <p>{party.email}</p> : null}
      {party.phone ? <p>{party.phone}</p> : null}
    </div>
  );
}

export function DocPreview({ data, labels }: { data: DocData; labels: Dict["builder"] }) {
  return (
    <article className="doc-sheet" id="doc-preview">
      <header className="doc-header">
        <h1>{labels.types[data.type]}</h1>
        <div className="doc-meta">
          <div>
            {labels.number}: <strong>{data.number || "-"}</strong>
          </div>
          <div>
            {labels.issueDate}: <strong>{data.issueDate || "-"}</strong>
          </div>
          {data.type !== "contract" ? (
            <div>
              {labels.dueDate}: <strong>{data.dueDate || "-"}</strong>
            </div>
          ) : null}
        </div>
      </header>

      <div className="doc-parties">
        <Party title={labels.seller} party={data.seller} />
        <Party title={labels.buyer} party={data.buyer} />
      </div>

      {data.type === "contract" ? (
        <section className="doc-contract">
          {data.contractTitle ? <h2>{data.contractTitle}</h2> : null}
          <pre>{data.contractBody || labels.placeholders.contractBody}</pre>
        </section>
      ) : (
        <section>
          <table className="doc-table">
            <thead>
              <tr>
                <th>{labels.description}</th>
                <th>{labels.qty}</th>
                <th>{labels.price}</th>
                <th>{labels.lineTotal}</th>
              </tr>
            </thead>
            <tbody>
              {data.items.map((item) => (
                <tr key={item.id}>
                  <td>{item.description || labels.placeholders.item}</td>
                  <td>{item.qty}</td>
                  <td>{Number(item.price).toFixed(2)}</td>
                  <td>{lineTotal(item).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="doc-total">
            {labels.subtotal}: <strong>{docSubtotal(data).toFixed(2)} {data.currency}</strong>
          </div>
        </section>
      )}

      {data.notes ? (
        <section className="doc-notes">
          <h3>{labels.notes}</h3>
          <p>{data.notes}</p>
        </section>
      ) : null}
    </article>
  );
}
