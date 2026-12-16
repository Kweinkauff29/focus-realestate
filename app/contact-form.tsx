"use client";
import { useState } from "react";

const idxOrigin = "https://sneak-idx-worker.bonitaspringsrealtors.workers.dev";
const site = "ursula-weinkauff";
const consentLabel = "I agree to be contacted about this request.";
const leadMessageLimit = 2000;

export function ContactForm({ kind = "contact" }: { kind?: "contact" | "dream" | "valuation" }) {
  const [state,setState]=useState<"idle"|"sending"|"sent"|"error">("idle");
  const [notice,setNotice]=useState("");
  const isDream = kind === "dream";
  const isValuation = kind === "valuation";
  return (
    <form className="lead-form" onSubmit={async event => {
      event.preventDefault();
      const form = event.currentTarget;
      const fields = new FormData(form);
      if (fields.get("consent") !== "on") {
        setState("error");
        setNotice("Please confirm that Ursula’s team can contact you about this request.");
        return;
      }

      setState("sending");
      setNotice("Sending your request…");
      try {
        const bootstrap = await fetch(`${idxOrigin}/idx/v1/bootstrap?site=${site}`);
        const session = bootstrap.ok ? await bootstrap.json() : null;
        if (typeof session?.session !== "string" || !session.session) {
          throw new Error("Unable to connect. Please call 239-297-2777 or try again.");
        }

        const details = [
          ...["location", "price", "type", "beds", "baths"]
            .filter(key => fields.get(key))
            .map(key => `${key}: ${fields.get(key)}`),
          String(fields.get("message") || ""),
        ].filter(Boolean).join("\n");
        // The IDX service stores the lead message and its server-side submission time.
        const consent = `Contact consent: ${consentLabel}\n`;
        const message = consent + details.slice(0, leadMessageLimit - consent.length);
        const response = await fetch(`${idxOrigin}/idx/v1/lead?site=${site}`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${session.session}` },
          body: JSON.stringify({
            name: [fields.get("firstName"), fields.get("lastName")].join(" "),
            email: fields.get("email"),
            phone: fields.get("phone"),
            message,
            leadType: kind,
            companyWebsite: fields.get("companyWebsite"),
            sourceUrl: window.location.origin + window.location.pathname,
          }),
        });
        const result = await response.json().catch(() => null);
        if (!response.ok || result?.success !== true) {
          throw new Error(result?.message || "Unable to send. Please try again.");
        }

        form.reset();
        setState("sent");
        setNotice("Thank you. Ursula’s team has received your request and will follow up.");
      } catch (error) {
        setState("error");
        setNotice(error instanceof Error ? error.message : "Unable to send. Please try again.");
      }
    }}>
      <input type="hidden" name="kind" value={kind} />
      <div className="form-grid">
        <label>First Name<input name="firstName" required /></label>
        <label>Last Name<input name="lastName" required /></label>
        <label>Email Address<input name="email" type="email" required /></label>
        <label>Phone Number<input name="phone" type="tel" /></label>
        {(isDream || isValuation) && <label className="wide">Property or preferred location<input name="location" placeholder={isValuation ? "Property address" : "City, community, ZIP or address"} required /></label>}
        {isDream && <>
          <label>Price range<select name="price"><option>Any</option><option>Under $500,000</option><option>$500,000 – $1,000,000</option><option>$1,000,000+</option></select></label>
          <label>Property type<select name="type"><option>Single Family Home</option><option>Condominium</option><option>Townhouse</option><option>Lots & Land</option><option>Other</option></select></label>
          <label>Bedrooms<select name="beds"><option>Any</option><option>2+</option><option>3+</option><option>4+</option></select></label>
          <label>Bathrooms<select name="baths"><option>Any</option><option>2+</option><option>3+</option><option>4+</option></select></label>
        </>}
        <label className="wide">{isValuation ? "Tell us about your property" : isDream ? "Additional preferences" : "How can we help?"}<textarea name="message" rows={6} required={!isDream} /></label>
      </div>
      <label className="consent"><input type="checkbox" name="consent" required /> {consentLabel}</label>
      <div aria-hidden="true" style={{position:"absolute",left:"-10000px"}}><label>Website<input name="companyWebsite" tabIndex={-1} autoComplete="off" /></label></div>
      <p>Your contact details and request will be shared with Ursula’s real estate team.</p>
      <button className="button dark" type="submit" disabled={state==="sending"}>{state==="sending"?"Sending…":"Send"}</button>
      <p role="status">{notice}</p>
    </form>
  );
}

