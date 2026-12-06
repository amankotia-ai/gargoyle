import { useCallback, useEffect, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useLocation } from 'react-router-dom';
import { contact, details, expect, handover as handoverCopy, head, meta, sent, visit } from '../contact/content';
import { contactCss } from '../contact/styles';
import { visitWeeks, type VisitDay } from '../contact/visitDays';
import { sendEnquiry, type Enquiry, type EnquiryResult } from '../contact/sendEnquiry';
import VisitPicker from '../contact/VisitPicker';
import EnquiryForm from '../contact/EnquiryForm';
import { enquiryLines, planLine, range, readHandover, summaryRows } from '../contact/handover';
import type { PricingRequest } from '../pricing/request';

type Stage = 'day' | 'details' | 'sent';
type Draft = Omit<Enquiry, 'visit' | 'estimate'>;
const EMPTY: Draft = { name: '', email: '', phone: '', message: '' };

/* Contact: pick a day for the site visit (VisitPicker), then the details (TextField, Button).
   Details come after the day, as the decision flow asks; "send a message instead" skips the day.
   When /pricing hands over a booking (router state, see ../contact/handover.ts), the page opens on it: the
   estimate and plan as a short summary, the chosen day preselected, and both carried into the enquiry.
   Where the enquiry goes is decided in ../contact/sendEnquiry.ts. */
export default function Contact() {
  const [weeks, setWeeks] = useState<VisitDay[][] | null>(null);
  const [stage, setStage] = useState<Stage>('day');
  const [day, setDay] = useState<{ iso: string; label: string } | null>(null);
  const [withVisit, setWithVisit] = useState(true);
  const [result, setResult] = useState<EnquiryResult | null>(null);
  const [request, setRequest] = useState<PricingRequest | null>(null);
  /* a new tray for every arrival (with or without a hand-over), so the day picker opens on its preselected day */
  const [pickerKey, setPickerKey] = useState(0);
  const draft = useRef<Draft>(EMPTY);
  const focusTo = useRef<string | null>(null);
  const booking = useRef<HTMLElement>(null);
  const { state } = useLocation();

  /* Days depend on today's date and the hand-over lives in router state, so both are read on the client only
     (the prerendered page is always the plain contact page). A phone shows one week at a time, so it gets one
     closed week on the end to let the pager reach the fourth. */
  useEffect(() => {
    const phone = window.matchMedia('(max-width: 980px)').matches;
    const w = visitWeeks(new Date(), 4, 1, phone ? 1 : 0);
    const open = w.flat().filter((d) => !d.disabled);
    const req = readHandover(state);
    const asked = req ? open.find((d) => d.iso === req.visitDay) : undefined;
    const pick = asked ?? open[0];
    setWeeks(w);
    setRequest(req);
    setStage('day');
    setPickerKey((k) => k + 1);
    if (pick) setDay({ iso: pick.iso, label: pick.label });
  }, [state]);

  /* Arriving with a booking: open on it. The shell scrolls to the top after a route change, so wait a frame. */
  useEffect(() => {
    if (!request) return;
    const id = requestAnimationFrame(() => {
      booking.current?.scrollIntoView({ block: 'start' });
      document.getElementById('ct-request-h')?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(id);
  }, [request]);

  /* Move focus to the start of each new stage. */
  useEffect(() => {
    if (!focusTo.current) return;
    document.getElementById(focusTo.current)?.focus();
    focusTo.current = null;
  }, [stage]);

  const go = (next: Stage, focus: string) => {
    focusTo.current = focus;
    setStage(next);
  };

  const choose = useCallback((iso: string, label: string) => setDay({ iso, label }), []);

  const submit = async (v: Draft) => {
    const r = await sendEnquiry({ ...v, visit: withVisit ? day : null, estimate: request ? enquiryLines(request) : undefined });
    setResult(r);
    go('sent', 'ct-sent');
  };

  const restart = () => {
    draft.current = EMPTY;
    setResult(null);
    setWithVisit(true);
    go('day', 'ct-day-h');
  };

  return (
    <>
      <Helmet>
        <title>{meta.title}</title>
        <meta name="description" content={meta.description} />
      </Helmet>
      <style dangerouslySetInnerHTML={{ __html: contactCss }} />

      {/* Page head: h1, lead and the contact details */}
      <section className="ct-s ct-top">
        <div className="g-head g-grid">
          <h1 className="g-display">{head.h1}</h1>
          <div>
            <p className="g-lead">
              {head.lead} <span>{head.leadMute}</span>
            </p>
            <dl className="g-spec g-spec--first-strong">
              <div>
                <dt>Email</dt>
                <dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd><a href={contact.phoneHref}>{contact.phone}</a></dd>
              </div>
              <div>
                <dt>Calls</dt>
                <dd>{contact.hours}</dd>
              </div>
              <div>
                <dt>Location</dt>
                <dd>{contact.location}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Booking: the day first, then the details */}
      <section className="ct-s ct-book" aria-label="Book a visit or send a message" ref={booking}>
        {request && stage !== 'sent' && (
          <div className="g-grid ct-row">
            <div className="ct-side">
              <h2 className="heading" id="ct-request-h" tabIndex={-1}>{handoverCopy.heading}</h2>
              <p className="g-mute">{handoverCopy.line}</p>
              <Link className="g-link" to="/pricing">{handoverCopy.change}</Link>
            </div>
            <dl className="ct-main ct-narrow g-spec g-spec--first-strong">
              {summaryRows(request).map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        {stage === 'day' && (
          <div className="g-grid ct-row">
            <div className="ct-side">
              <h2 className="heading" id="ct-day-h" tabIndex={-1}>{visit.heading}</h2>
              <p className="g-mute">{visit.line}</p>
              <button
                type="button"
                className="g-link"
                onClick={() => {
                  setWithVisit(false);
                  go('details', 'ct-name');
                }}
              >
                {visit.skip}
              </button>
            </div>
            <div className="ct-main">
              {weeks && day ? (
                <VisitPicker
                  key={pickerKey}
                  weeks={weeks}
                  initial={day.iso}
                  chosenLabel={day.label}
                  bookLabel={visit.book}
                  onChoose={choose}
                  onBook={() => {
                    setWithVisit(true);
                    go('details', 'ct-name');
                  }}
                />
              ) : (
                <div className="g-tray ct-tray-wait" aria-hidden="true" />
              )}
            </div>
          </div>
        )}

        {stage === 'details' && (
          <div className="g-grid ct-row">
            <div className="ct-side">
              <h2 className="heading">{details.heading}</h2>
              <p className="g-mute">{withVisit && day ? details.withVisit(day.label) : details.noVisit}</p>
              {request && (
                <p className="g-mute">
                  {planLine(request)}, {range(request.breakdown.totalLow, request.breakdown.totalHigh)}.
                </p>
              )}
              <button type="button" className="g-link" onClick={() => go('day', 'ct-day-h')}>
                {withVisit ? details.change : details.pickDay}
              </button>
            </div>
            <div className="ct-main ct-narrow">
              <EnquiryForm
                hasVisit={withVisit && !!day}
                messageLabel={request ? handoverCopy.messageLabel : undefined}
                initial={draft.current}
                onDraft={(v) => (draft.current = v)}
                onSubmit={submit}
              />
            </div>
          </div>
        )}

        {stage === 'sent' && result && (
          <div className="g-grid ct-row">
            <div className="ct-side">
              <h2 className="heading">{sent.heading}</h2>
            </div>
            <div className="ct-main ct-narrow ct-sent" id="ct-sent" tabIndex={-1} role="status">
              <p className="g-lead">{sent.line(contact.email)}</p>
              <p className="g-mute">
                {sent.fallback} <a className="g-link" href={result.href}>email {contact.email}</a> or call{' '}
                <a className="g-link" href={contact.phoneHref}>{contact.phone}</a>.
              </p>
              <button type="button" className="g-link" onClick={restart}>
                {sent.again}
              </button>
            </div>
          </div>
        )}
      </section>

      {/* What to expect: the old page's four promises, under rules */}
      <section className="ct-s ct-s--last" aria-labelledby="ct-expect-h">
        <div className="g-grid ct-row">
          <div className="ct-side">
            <h2 className="heading" id="ct-expect-h">{expect.heading}</h2>
          </div>
          <ul className="ct-main g-grid ct-expect">
            {expect.items.map((it, i) => (
              <li key={it.title}>
                <h3>{it.title}</h3>
                <p>{it.text}</p>
                {i === expect.items.length - 1 && (
                  <Link className="g-link" to="/pricing">{expect.pricingLink}</Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
