# Styled Intake Site

Static intake site for the Styled personal styling beta consultation.

## Flow

1. Visitor fills out the guided intake form.
2. The form posts JSON to a Make.com webhook.
3. Make can create a Google Sheets row from the submitted fields.
4. After a successful webhook response, the site reveals the Calendly booking CTA.

Calendly URL:

```text
https://calendly.com/lawrenceorechnyc/30min
```

## Make webhook setup

Replace the placeholder in `script.js`:

```js
const webhookUrl = "https://hook.us1.make.com/replace-with-styled-webhook";
```

with the Styled Make webhook URL. Until that value is configured, the form will validate but will
not submit.

## Render

This repo includes `render.yaml` for a static web service:

- `env: static`
- `staticPublishPath: .`
- no build command

## Intake fields

The form combines the pre-consultation intake basics and quick intake form:

- contact info
- links to current outfit photos
- links to inspiration photos
- height/sizing/shoe size, optional
- budget
- upcoming occasions
- style likes and dislikes
- main style problem
- current style confidence scale
- success definition
