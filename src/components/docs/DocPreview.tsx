"use client";

import { docTotals, isAgreement, lineNet, type DocData } from "@/config/docs";
import type { Dict } from "@/i18n";

function money(n: number, currency: string) {
  return `${n.toFixed(2)} ${currency}`;
}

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
  const totals = docTotals(data);
  const agreement = isAgreement(data.type);

  return (
    <article className={`doc-sheet doc-template-${data.template || "classic"}`} id="doc-preview" data-status={data.status}>
      <header className="doc-header">
        <div className="doc-brand-row">
          {data.logoDataUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={data.logoDataUrl} alt="" className="doc-logo" />
          ) : null}
          <div>
            <div className="doc-status-pill">{labels.statuses[data.status]}</div>
            <h1>{labels.types[data.type]}</h1>
            <div className="doc-meta">
              <div>
                {labels.number}: <strong>{data.number || "-"}</strong>
              </div>
              <div>
                {labels.issueDate}: <strong>{data.issueDate || "-"}</strong>
              </div>
              {data.place ? (
                <div>
                  {labels.place}: <strong>{data.place}</strong>
                </div>
              ) : null}
              {!agreement ? (
                <div>
                  {labels.dueDate}: <strong>{data.dueDate || "-"}</strong>
                </div>
              ) : null}
              {data.type === "quote" && data.validUntil ? (
                <div>
                  {labels.validUntil}: <strong>{data.validUntil}</strong>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </header>

      <div className="doc-parties">
        <Party title={labels.seller} party={data.seller} />
        <Party title={labels.buyer} party={data.buyer} />
      </div>

      {agreement ? (
        <section className="doc-contract">
          {data.contractTitle ? <h2>{data.contractTitle}</h2> : null}
          <pre>{data.contractBody || (data.type === "nda" ? labels.placeholders.ndaBody : labels.placeholders.contractBody)}</pre>
        </section>
      ) : (
        <section>
          <table className="doc-table">
            <thead>
              <tr>
                <th>{labels.description}</th>
                <th>{labels.qty}</th>
                <th>{labels.price}</th>
                <th>{labels.vatRate}</th>
                <th>{labels.lineTotal}</th>
              </tr>
            </thead>
            <tbody>
              {data.items.map((item) => (
                <tr key={item.id}>
                  <td>{item.description || labels.placeholders.item}</td>
                  <td>{item.qty}</td>
                  <td>{Number(item.price).toFixed(2)}</td>
                  <td>{Number(item.vatRate).toFixed(0)}%</td>
                  <td>{lineNet(item).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="doc-totals">
            <div>
              {labels.net}: <strong>{money(totals.net, data.currency)}</strong>
            </div>
            {totals.discount > 0 ? (
              <div>
                {labels.discount}: <strong>-{money(totals.discount, data.currency)}</strong>
              </div>
            ) : null}
            <div>
              {labels.vat}: <strong>{money(totals.vat, data.currency)}</strong>
            </div>
            <div className="doc-grand">
              {labels.gross}: <strong>{money(totals.gross, data.currency)}</strong>
            </div>
          </div>

          {(data.paymentMethod || data.bankName || data.iban || data.swift) && (
            <section className="doc-payment">
              <h3>{labels.payment}</h3>
              {data.paymentMethod ? (
                <p>
                  {labels.paymentMethod}: {data.paymentMethod}
                </p>
              ) : null}
              {data.bankName ? (
                <p>
                  {labels.bankName}: {data.bankName}
                </p>
              ) : null}
              {data.iban ? (
                <p>
                  {labels.iban}: {data.iban}
                </p>
              ) : null}
              {data.swift ? (
                <p>
                  {labels.swift}: {data.swift}
                </p>
              ) : null}
            </section>
          )}
        </section>
      )}

      {data.notes ? (
        <section className="doc-notes">
          <h3>{labels.notes}</h3>
          <p>{data.notes}</p>
        </section>
      ) : null}

      <section className="doc-signs">
        <div>
          <div className="doc-sign-line" />
          <p>{data.signatureSeller || labels.seller}</p>
        </div>
        <div>
          <div className="doc-sign-line" />
          <p>{data.signatureBuyer || labels.buyer}</p>
        </div>
      </section>
    </article>
  );
}
