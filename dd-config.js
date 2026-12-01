// Datadog RUM — Browser application "IndiaMART Demo – WebView"
// Org: richas_dd_org (US1). These are public, write-only values: the client
// token cannot read data and is safe in a public repo. No API key belongs here.
window.DD_DEMO_CONFIG = {
  applicationId:  'c09a216d-6448-4356-ad85-8481da50ef3a',
  clientToken:    'pub40ba63e65bb594e675d1a5e53055841d',

  // US1. Must match useSite(DatadogSite.US1) in DemoApplication.kt.
  site:           'datadoghq.com',

  // `service` is what identifies these events as the web component inside the
  // parent mobile session — the attribute that marks a WebView in RUM.
  service:        'indiamart-demo-web',
  env:            'demo',
  version:        '1.0.0',

  // Optional, from the setup page. Lets you change Session Replay sample rate
  // and privacy level from the Datadog UI with no redeploy. Left unused so the
  // demo stays deterministic — see step 6 if you want to show it live.
  // remoteConfigurationId: 'c1c314eb-6d2f-4d0f-be9e-62ccd0c5626c',
};
